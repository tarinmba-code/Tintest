"""Build calendar artifacts (Google Calendar URL + .ics) with no external API."""

from urllib.parse import urlencode


def _fmt(date, hour):
    """Format 'YYYY-MM-DD' + integer hour -> 'YYYYMMDDTHHMMSS' (local, floating)."""
    return f"{date.replace('-', '')}T{hour:02d}0000"


def google_calendar_url(title, date, start_hour, end_hour, location, details):
    params = {
        "action": "TEMPLATE",
        "text": title,
        "dates": f"{_fmt(date, start_hour)}/{_fmt(date, end_hour)}",
        "location": location,
        "details": details,
        "ctz": "Asia/Bangkok",
    }
    return "https://calendar.google.com/calendar/render?" + urlencode(params)


def ics_file(title, date, start_hour, end_hour, location, details):
    uid = f"{date}-{start_hour}@meetup.local"
    lines = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Meetup Scheduler//TH//EN",
        "CALSCALE:GREGORIAN",
        "BEGIN:VEVENT",
        f"UID:{uid}",
        f"DTSTART;TZID=Asia/Bangkok:{_fmt(date, start_hour)}",
        f"DTEND;TZID=Asia/Bangkok:{_fmt(date, end_hour)}",
        f"SUMMARY:{title}",
        f"LOCATION:{location}",
        f"DESCRIPTION:{details}",
        "END:VEVENT",
        "END:VCALENDAR",
    ]
    return "\r\n".join(lines)
