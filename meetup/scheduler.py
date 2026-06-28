"""
Scheduling logic: find the time slots where the most members are available.

A "slot" is identified by a string "YYYY-MM-DD|HH" (date + start hour).
A meeting needs `duration_hours` consecutive slots on the same date.
"""

from collections import defaultdict


def build_slots(dates, start_hour, end_hour):
    """Return the ordered list of slot ids for the given dates and hour range.

    Each slot represents a 1-hour block starting at `hour`. The last usable
    start hour is end_hour - 1 (so a slot at end_hour-1 ends at end_hour).
    """
    slots = []
    for d in dates:
        for hour in range(start_hour, end_hour):
            slots.append(f"{d}|{hour:02d}")
    return slots


def _consecutive_blocks(date_slots, duration):
    """Yield lists of `duration` consecutive slots (same date, adjacent hours)."""
    for i in range(len(date_slots) - duration + 1):
        block = date_slots[i:i + duration]
        hours = [int(s.split("|")[1]) for s in block]
        # ensure the hours are truly consecutive
        if all(hours[j] + 1 == hours[j + 1] for j in range(len(hours) - 1)):
            yield block


def rank_meeting_times(members, availability, duration_hours, dates,
                       start_hour, end_hour):
    """Rank candidate meeting blocks by how many members can attend all of it.

    members: list of {"id", "name"}
    availability: dict member_id -> set(slot_id)
    Returns a sorted list (best first) of dicts:
        {date, start_hour, end_hour, available, unavailable, count, total}
    """
    member_by_id = {m["id"]: m["name"] for m in members}
    total = len(members)

    # group slots by date, preserving hour order
    by_date = defaultdict(list)
    for d in dates:
        for hour in range(start_hour, end_hour):
            by_date[d].append(f"{d}|{hour:02d}")

    results = []
    for d in dates:
        for block in _consecutive_blocks(by_date[d], duration_hours):
            # members available for EVERY slot in the block
            available_ids = [
                mid for mid in member_by_id
                if all(slot in availability.get(mid, set()) for slot in block)
            ]
            start_h = int(block[0].split("|")[1])
            results.append({
                "date": d,
                "start_hour": start_h,
                "end_hour": start_h + duration_hours,
                "available": [member_by_id[mid] for mid in available_ids],
                "unavailable": [
                    member_by_id[mid] for mid in member_by_id
                    if mid not in available_ids
                ],
                "count": len(available_ids),
                "total": total,
            })

    # best = most people available, then earliest date/time as a tiebreaker
    results.sort(key=lambda r: (-r["count"], r["date"], r["start_hour"]))
    return results


def heatmap(members, availability, dates, start_hour, end_hour):
    """Return per-slot availability counts for rendering the overview grid."""
    counts = {}
    names = {}
    for d in dates:
        for hour in range(start_hour, end_hour):
            slot = f"{d}|{hour:02d}"
            avail = [m["name"] for m in members
                     if slot in availability.get(m["id"], set())]
            counts[slot] = len(avail)
            names[slot] = avail
    return counts, names
