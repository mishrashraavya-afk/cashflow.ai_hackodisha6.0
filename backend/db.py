"""Storage: SQLite by default, Postgres when DATABASE_URL is set.

SQL is written once with `?` placeholders; they are rewritten for Postgres.
"""

import contextlib
import os
import sqlite3
from pathlib import Path

DATA_DIR = Path(os.environ.get("CASHFLOW_DATA", Path(__file__).resolve().parent / "data"))
DB_PATH = DATA_DIR / "cashflow.db"

# Parents before children, so a backup restores in this order.
TABLES = ("users", "sessions", "workspaces", "transactions", "sim_events", "ai_usage")

SCHEMA = [
    """CREATE TABLE IF NOT EXISTS users (
        id            {serial},
        email         TEXT NOT NULL UNIQUE,
        name          TEXT NOT NULL,
        pw_salt       {blob} NOT NULL,
        pw_hash       {blob} NOT NULL,
        recovery_salt {blob},
        recovery_hash {blob},
        created_at    TEXT NOT NULL
    )""",
    """CREATE TABLE IF NOT EXISTS sessions (
        token_hash TEXT PRIMARY KEY,
        user_id    BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        expires_at {float} NOT NULL
    )""",
    """CREATE TABLE IF NOT EXISTS workspaces (
        user_id          BIGINT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
        profession       TEXT NOT NULL,
        opening_balance  {float} NOT NULL,
        monthly_income   {float} NOT NULL,
        monthly_expenses {float} NOT NULL,
        language         TEXT NOT NULL DEFAULT 'en',
        theme            TEXT NOT NULL DEFAULT 'dark',
        version          INTEGER NOT NULL DEFAULT 1,
        updated_at       TEXT NOT NULL
    )""",
    """CREATE TABLE IF NOT EXISTS transactions (
        user_id  BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        id       TEXT NOT NULL,
        position INTEGER NOT NULL DEFAULT 0,
        name     TEXT NOT NULL,
        type     TEXT NOT NULL CHECK (type IN ('income', 'expense')),
        category TEXT NOT NULL,
        amount   {float} NOT NULL,
        date     TEXT NOT NULL,
        PRIMARY KEY (user_id, id)
    )""",
    """CREATE TABLE IF NOT EXISTS sim_events (
        user_id          BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        id               TEXT NOT NULL,
        position         INTEGER NOT NULL,
        name             TEXT NOT NULL,
        name_key         TEXT,
        type             TEXT NOT NULL CHECK (type IN ('income', 'expense')),
        amount           {float} NOT NULL,
        day              INTEGER NOT NULL,
        group_id         TEXT,
        delay_adjustment INTEGER NOT NULL DEFAULT 0,
        PRIMARY KEY (user_id, id)
    )""",
    # Failed sign-ins and sign-ups, where memory is not shared between instances (Vercel).
    """CREATE TABLE IF NOT EXISTS rate_hits (
        key TEXT NOT NULL,
        at  {float} NOT NULL
    )""",
    "CREATE INDEX IF NOT EXISTS rate_hits_key ON rate_hits (key, at)",
    # No foreign key: deleting an account must not reset the site-wide daily AI cap.
    """CREATE TABLE IF NOT EXISTS ai_usage (
        day     TEXT NOT NULL,
        user_id BIGINT NOT NULL,
        count   INTEGER NOT NULL,
        PRIMARY KEY (day, user_id)
    )""",
]

# Columns added since the first release; databases created before then need them.
ADDED_COLUMNS = (
    ("users", "recovery_salt", "BLOB"),
    ("users", "recovery_hash", "BLOB"),
    ("workspaces", "version", "INTEGER NOT NULL DEFAULT 1"),
    ("transactions", "position", "INTEGER NOT NULL DEFAULT 0"),
)


def database_url():
    return os.environ.get("DATABASE_URL", "")


class Conn:
    def __init__(self, raw, postgres):
        self.raw, self.postgres = raw, postgres

    def _sql(self, sql):
        return sql.replace("?", "%s") if self.postgres else sql

    def execute(self, sql, params=()):
        return self.raw.execute(self._sql(sql), params)

    def executemany(self, sql, rows):
        cursor = self.raw.cursor()
        cursor.executemany(self._sql(sql), rows)


@contextlib.contextmanager
def connect():
    """One transaction: committed on success, rolled back on error, always closed."""
    url = database_url()
    if url:
        import psycopg
        from psycopg.rows import dict_row
        raw = psycopg.connect(url, row_factory=dict_row, connect_timeout=10)
    else:
        DATA_DIR.mkdir(parents=True, exist_ok=True)
        raw = sqlite3.connect(DB_PATH, timeout=10)
        raw.row_factory = sqlite3.Row
        raw.execute("PRAGMA foreign_keys = ON")
    try:
        with raw:  # commits or rolls back
            yield Conn(raw, bool(url))
    finally:
        raw.close()


def is_duplicate(error):
    return isinstance(error, sqlite3.IntegrityError) or getattr(error, "sqlstate", None) == "23505"


def init_db():
    postgres = bool(database_url())
    types = ({"serial": "BIGSERIAL PRIMARY KEY", "blob": "BYTEA", "float": "DOUBLE PRECISION"}
             if postgres else {"serial": "INTEGER PRIMARY KEY", "blob": "BLOB", "float": "REAL"})
    with connect() as conn:
        for statement in SCHEMA:
            conn.execute(statement.format(**types))
        if not postgres:  # only SQLite databases predate these columns
            conn.execute("PRAGMA journal_mode = WAL")
            for table, column, kind in ADDED_COLUMNS:
                existing = [r["name"] for r in conn.execute(f"PRAGMA table_info({table})")]
                if column not in existing:
                    conn.execute(f"ALTER TABLE {table} ADD COLUMN {column} {kind}")
