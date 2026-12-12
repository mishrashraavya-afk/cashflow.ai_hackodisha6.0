"""Vercel entry point: every request is rewritten here (see vercel.json)."""

import os
import sys
import urllib.parse
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "backend"))
import server  # noqa: E402
import db      # noqa: E402

if not db.database_url():
    raise RuntimeError("Set DATABASE_URL to a Postgres database; Vercel cannot keep SQLite files.")

try:
    db.init_db()
except Exception:  # two cold starts can create the tables at once
    db.init_db()


class handler(server.Handler):
    def route(self, method):
        # vercel.json passes the requested path in __path; put it back.
        parts = urllib.parse.urlsplit(self.path)
        query = urllib.parse.parse_qs(parts.query)
        if "__path" in query:
            self.path = urllib.parse.quote("/" + query["__path"][0].lstrip("/"))
        super().route(method)
