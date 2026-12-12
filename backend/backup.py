"""Back up or restore the whole database (SQLite, or Postgres via DATABASE_URL).

    python backend/backup.py                   # writes backups/cashflow-<time>.json
    python backend/backup.py --restore FILE    # loads a backup into an EMPTY database

The file contains every user's records and password hashes: keep it private.
"""

import argparse
import base64
import json
import sys
from datetime import datetime, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import server  # noqa: E402,F401  (loads backend/.env)
import db      # noqa: E402

SKIP = {"sessions"}  # sign-ins are not worth keeping; users sign in again


def encode(value):
    if isinstance(value, (bytes, memoryview)):
        return {"b64": base64.b64encode(bytes(value)).decode()}
    raise TypeError(type(value))


def decode(value):
    return base64.b64decode(value["b64"]) if isinstance(value, dict) else value


def backup(path):
    with db.connect() as conn:
        if conn.postgres:  # one consistent view across all tables
            conn.execute("SET TRANSACTION ISOLATION LEVEL REPEATABLE READ")
        else:
            conn.execute("BEGIN")
        data = {t: [dict(r) for r in conn.execute(f"SELECT * FROM {t}").fetchall()]
                for t in db.TABLES if t not in SKIP}
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, default=encode, ensure_ascii=False), encoding="utf-8")
    print(f"Saved {len(data['users'])} accounts to {path}")


def restore(path):
    data = json.loads(path.read_text(encoding="utf-8"))
    db.init_db()
    with db.connect() as conn:
        if conn.execute("SELECT COUNT(*) AS n FROM users").fetchone()["n"]:
            sys.exit("The database already has accounts; restore only into an empty one.")
        for table in db.TABLES:
            rows = data.get(table) or []
            if rows:
                columns = list(rows[0])
                conn.executemany(
                    f"INSERT INTO {table} ({','.join(columns)}) VALUES ({','.join('?' * len(columns))})",
                    [[decode(r[c]) for c in columns] for r in rows])
        if conn.postgres:  # new accounts must continue after the restored ids
            conn.execute("SELECT setval(pg_get_serial_sequence('users','id'), "
                         "COALESCE((SELECT MAX(id) FROM users), 0) + 1, false)")
    print(f"Restored {len(data['users'])} accounts")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="CashFlow AI backup")
    parser.add_argument("--restore", type=Path)
    args = parser.parse_args()
    if args.restore:
        restore(args.restore)
    else:
        stamp = datetime.now(timezone.utc).strftime("%Y%m%d-%H%M%S")
        backup(Path(__file__).resolve().parent.parent / "backups" / f"cashflow-{stamp}.json")
