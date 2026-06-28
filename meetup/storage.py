"""Simple SQLite persistence for groups, members and availability."""

import json
import os
import secrets
import sqlite3
from contextlib import contextmanager

DB_PATH = os.environ.get("MEETUP_DB", os.path.join(os.path.dirname(__file__), "meetup.db"))


@contextmanager
def _conn():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    try:
        yield conn
        conn.commit()
    finally:
        conn.close()


def init_db():
    with _conn() as c:
        c.executescript(
            """
            CREATE TABLE IF NOT EXISTS groups (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                dates TEXT NOT NULL,          -- JSON list of "YYYY-MM-DD"
                start_hour INTEGER NOT NULL,
                end_hour INTEGER NOT NULL,
                duration INTEGER NOT NULL,
                area TEXT NOT NULL,
                cuisine TEXT NOT NULL,
                max_price INTEGER NOT NULL,
                created_at TEXT NOT NULL,
                confirmed TEXT                -- JSON of the confirmed plan, or NULL
            );
            CREATE TABLE IF NOT EXISTS members (
                id TEXT PRIMARY KEY,
                group_id TEXT NOT NULL,
                name TEXT NOT NULL,
                slots TEXT NOT NULL,          -- JSON list of slot ids
                FOREIGN KEY (group_id) REFERENCES groups(id)
            );
            """
        )


def create_group(name, dates, start_hour, end_hour, duration, area, cuisine,
                 max_price, created_at):
    gid = secrets.token_urlsafe(6)
    with _conn() as c:
        c.execute(
            "INSERT INTO groups (id, name, dates, start_hour, end_hour, duration, "
            "area, cuisine, max_price, created_at, confirmed) "
            "VALUES (?,?,?,?,?,?,?,?,?,?,NULL)",
            (gid, name, json.dumps(dates), start_hour, end_hour, duration,
             area, cuisine, max_price, created_at),
        )
    return gid


def get_group(gid):
    with _conn() as c:
        row = c.execute("SELECT * FROM groups WHERE id=?", (gid,)).fetchone()
    if not row:
        return None
    g = dict(row)
    g["dates"] = json.loads(g["dates"])
    g["confirmed"] = json.loads(g["confirmed"]) if g["confirmed"] else None
    return g


def get_members(gid):
    with _conn() as c:
        rows = c.execute(
            "SELECT * FROM members WHERE group_id=? ORDER BY rowid", (gid,)
        ).fetchall()
    return [{"id": r["id"], "name": r["name"], "slots": set(json.loads(r["slots"]))}
            for r in rows]


def upsert_member(gid, name, slots, member_id=None):
    """Create a member or update an existing one's availability (by id or name)."""
    with _conn() as c:
        if member_id:
            existing = c.execute(
                "SELECT id FROM members WHERE id=? AND group_id=?",
                (member_id, gid)).fetchone()
        else:
            existing = c.execute(
                "SELECT id FROM members WHERE group_id=? AND name=?",
                (gid, name)).fetchone()
        if existing:
            mid = existing["id"]
            c.execute("UPDATE members SET name=?, slots=? WHERE id=?",
                      (name, json.dumps(sorted(slots)), mid))
        else:
            mid = secrets.token_urlsafe(6)
            c.execute("INSERT INTO members (id, group_id, name, slots) VALUES (?,?,?,?)",
                      (mid, gid, name, json.dumps(sorted(slots))))
    return mid


def save_confirmation(gid, plan):
    with _conn() as c:
        c.execute("UPDATE groups SET confirmed=? WHERE id=?",
                  (json.dumps(plan), gid))
