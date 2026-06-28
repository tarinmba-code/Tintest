"""
ก๊วนนัด (Meetup Scheduler) — Flask app.

Flow:
  1. Organizer creates a group: candidate dates, time window, meeting length,
     and restaurant preferences (area / cuisine / budget).
  2. Members open the share link and mark when they are free (when2meet grid).
  3. The app ranks the time blocks where the most members can attend and
     suggests matching restaurants.
  4. Organizer confirms a time + restaurant; everyone gets an
     "Add to Google Calendar" link and a downloadable .ics.
"""

import datetime as dt

from flask import (Flask, Response, jsonify, render_template, request,
                   url_for)

import calendar_links
import restaurants as resto
import scheduler
import storage

app = Flask(__name__)
storage.init_db()

THAI_DAYS = ["จันทร์", "อังคาร", "พุธ", "พฤหัสบดี", "ศุกร์", "เสาร์", "อาทิตย์"]
THAI_MONTHS = ["", "ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.",
               "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."]


def thai_date_label(iso):
    d = dt.date.fromisoformat(iso)
    return f"{THAI_DAYS[d.weekday()]} {d.day} {THAI_MONTHS[d.month]}"


def time_label(start_hour, end_hour):
    return f"{start_hour:02d}:00–{end_hour:02d}:00"


@app.route("/")
def index():
    # default candidate dates: the next 4 Fridays + Saturdays
    today = dt.date.today()
    suggestions = []
    d = today + dt.timedelta(days=1)
    while len(suggestions) < 6:
        if d.weekday() in (4, 5):  # Fri, Sat
            suggestions.append(d.isoformat())
        d += dt.timedelta(days=1)
    return render_template("index.html", areas=resto.AREAS,
                           cuisines=resto.CUISINES, prices=resto.PRICE_LABELS,
                           default_dates=suggestions)


@app.route("/create", methods=["POST"])
def create():
    data = request.get_json()
    dates = sorted(set(data.get("dates", [])))
    if not dates:
        return jsonify({"error": "ต้องเลือกอย่างน้อย 1 วัน"}), 400
    start_hour = int(data.get("start_hour", 17))
    end_hour = int(data.get("end_hour", 23))
    duration = int(data.get("duration", 2))
    if end_hour <= start_hour:
        return jsonify({"error": "เวลาสิ้นสุดต้องมากกว่าเวลาเริ่ม"}), 400
    if duration > (end_hour - start_hour):
        return jsonify({"error": "ระยะเวลานัดยาวเกินกว่าช่วงเวลาที่กำหนด"}), 400

    gid = storage.create_group(
        name=data.get("name", "ก๊วนนัด").strip() or "ก๊วนนัด",
        dates=dates, start_hour=start_hour, end_hour=end_hour, duration=duration,
        area=data.get("area", "any"), cuisine=data.get("cuisine", "any"),
        max_price=int(data.get("max_price", 4)),
        created_at=dt.datetime.now().isoformat(timespec="seconds"),
    )
    return jsonify({"group_id": gid, "url": url_for("group", gid=gid, _external=True)})


@app.route("/g/<gid>")
def group(gid):
    g = storage.get_group(gid)
    if not g:
        return "ไม่พบกลุ่มนี้", 404
    members = storage.get_members(gid)

    # build grid model
    grid_dates = [{"iso": d, "label": thai_date_label(d)} for d in g["dates"]]
    hours = list(range(g["start_hour"], g["end_hour"]))

    return render_template(
        "group.html", g=g, gid=gid, grid_dates=grid_dates, hours=hours,
        member_count=len(members),
        member_names=[m["name"] for m in members],
        areas=resto.AREAS, cuisines=resto.CUISINES, prices=resto.PRICE_LABELS,
    )


@app.route("/g/<gid>/availability", methods=["POST"])
def submit_availability(gid):
    g = storage.get_group(gid)
    if not g:
        return jsonify({"error": "ไม่พบกลุ่ม"}), 404
    data = request.get_json()
    name = (data.get("name") or "").strip()
    if not name:
        return jsonify({"error": "กรุณาใส่ชื่อ"}), 400
    slots = data.get("slots", [])
    mid = storage.upsert_member(gid, name, slots, member_id=data.get("member_id"))
    return jsonify({"member_id": mid, "ok": True})


@app.route("/g/<gid>/results")
def results(gid):
    g = storage.get_group(gid)
    if not g:
        return jsonify({"error": "ไม่พบกลุ่ม"}), 404
    members = storage.get_members(gid)
    availability = {m["id"]: m["slots"] for m in members}

    ranked = scheduler.rank_meeting_times(
        members, availability, g["duration"], g["dates"],
        g["start_hour"], g["end_hour"])
    counts, names = scheduler.heatmap(
        members, availability, g["dates"], g["start_hour"], g["end_hour"])

    picks, relaxed = resto.suggest(g["area"], g["cuisine"], g["max_price"])

    top = []
    for r in ranked[:5]:
        top.append({
            "date": r["date"],
            "date_label": thai_date_label(r["date"]),
            "time_label": time_label(r["start_hour"], r["end_hour"]),
            "start_hour": r["start_hour"],
            "end_hour": r["end_hour"],
            "count": r["count"],
            "total": r["total"],
            "available": r["available"],
            "unavailable": r["unavailable"],
        })

    return jsonify({
        "member_count": len(members),
        "member_names": [m["name"] for m in members],
        "top": top,
        "heatmap": counts,
        "heatmap_names": names,
        "restaurants": [
            {**p, "price_label": resto.PRICE_LABELS[p["price"]],
             "area_label": resto.AREAS.get(p["area"], p["area"]),
             "cuisine_label": resto.CUISINES.get(p["cuisine"], p["cuisine"])}
            for p in picks
        ],
        "restaurants_relaxed": relaxed,
        "confirmed": g["confirmed"],
    })


@app.route("/g/<gid>/confirm", methods=["POST"])
def confirm(gid):
    g = storage.get_group(gid)
    if not g:
        return jsonify({"error": "ไม่พบกลุ่ม"}), 404
    data = request.get_json()
    date = data["date"]
    start_hour = int(data["start_hour"])
    end_hour = int(data["end_hour"])
    restaurant = data.get("restaurant", {})

    title = f"{g['name']} — นัดประจำเดือน"
    location = restaurant.get("name", "")
    if restaurant.get("maps"):
        location_detail = f"{restaurant.get('name','')} ({restaurant.get('maps')})"
    else:
        location_detail = location
    details = (f"นัดรวมก๊วน '{g['name']}'\\n"
               f"ร้าน: {restaurant.get('name','(ยังไม่เลือก)')}\\n"
               f"แผนที่: {restaurant.get('maps','-')}")

    gcal = calendar_links.google_calendar_url(
        title, date, start_hour, end_hour, location_detail, details)

    plan = {
        "date": date,
        "date_label": thai_date_label(date),
        "time_label": time_label(start_hour, end_hour),
        "start_hour": start_hour,
        "end_hour": end_hour,
        "restaurant": restaurant,
        "gcal_url": gcal,
        "ics_url": url_for("download_ics", gid=gid, _external=True),
    }
    storage.save_confirmation(gid, plan)
    return jsonify(plan)


@app.route("/g/<gid>/event.ics")
def download_ics(gid):
    g = storage.get_group(gid)
    if not g or not g["confirmed"]:
        return "ยังไม่มีนัดที่ยืนยัน", 404
    p = g["confirmed"]
    r = p.get("restaurant", {})
    title = f"{g['name']} — นัดประจำเดือน"
    location = r.get("name", "")
    details = f"ร้าน: {r.get('name','-')} | แผนที่: {r.get('maps','-')}"
    ics = calendar_links.ics_file(
        title, p["date"], p["start_hour"], p["end_hour"], location, details)
    return Response(ics, mimetype="text/calendar",
                    headers={"Content-Disposition": "attachment; filename=meetup.ics"})


if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5001)
