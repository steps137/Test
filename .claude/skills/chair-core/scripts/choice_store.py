"""Durably record at most one browser choice per question and tree revision."""

import json
import os
import sqlite3
from contextlib import closing
from hmac import digest
from pathlib import Path
from secrets import token_hex
import stat


def require_plain_file(path: Path, *, missing_ok: bool = False) -> None:
    """Reject redirected or shared names before opening pilot-owned data."""
    if path.is_symlink() or path.resolve() != path:
        raise ValueError("Pilot data path is redirected")
    try:
        info = path.lstat()
    except FileNotFoundError:
        if missing_ok:
            return
        raise
    if (not stat.S_ISREG(info.st_mode) or info.st_nlink != 1
            or getattr(info, "st_file_attributes", 0) & stat.FILE_ATTRIBUTE_REPARSE_POINT):
        raise ValueError("Pilot data must be a regular file with a single name")


class ChoiceStore:
    """Keep receipts separate from the tree, including across MCP process restarts."""

    def __init__(self, path: Path, *, initialize: bool = True) -> None:
        self.path = path
        if not initialize:
            return
        with closing(self.connect(missing_ok=True)) as connection, connection:
            connection.execute("""
                CREATE TABLE IF NOT EXISTS choices (
                    revision TEXT NOT NULL,
                    question TEXT NOT NULL,
                    option TEXT NOT NULL,
                    PRIMARY KEY (revision, question)
                )
            """)
            connection.execute("""
                CREATE TABLE IF NOT EXISTS expired_waits (
                    revision TEXT NOT NULL,
                    question TEXT NOT NULL,
                    PRIMARY KEY (revision, question)
                )
            """)
            connection.execute("""
                CREATE TABLE IF NOT EXISTS viewer (
                    id INTEGER PRIMARY KEY CHECK (id = 1),
                    key TEXT NOT NULL,
                    port INTEGER CHECK (port BETWEEN 1 AND 65535)
                )
            """)
            connection.execute("INSERT OR IGNORE INTO viewer (id, key) VALUES (1, ?)", (token_hex(32),))
            connection.execute("""
                CREATE TABLE IF NOT EXISTS batches (
                    id TEXT PRIMARY KEY, revision TEXT NOT NULL, actions TEXT NOT NULL,
                    state TEXT NOT NULL CHECK (state IN ('pending', 'stale', 'completed')),
                    publication TEXT, publication_sha256 TEXT, applied_revision TEXT
                )
            """)
            connection.execute("""
                CREATE UNIQUE INDEX IF NOT EXISTS one_pending_batch ON batches (state)
                WHERE state = 'pending'
            """)

    def viewer_key(self) -> str:
        """Bind the private key to this local filename, even if a database is copied."""
        with closing(self.connect()) as connection:
            key = connection.execute("SELECT key FROM viewer WHERE id = 1").fetchone()[0]
        return digest(bytes.fromhex(key), os.path.normcase(str(self.path)).encode("utf-8"), "sha256").hex()

    def connect(self, *, missing_ok: bool = False) -> sqlite3.Connection:
        require_plain_file(self.path, missing_ok=missing_ok)
        return sqlite3.connect(self.path)

    def get(self, revision: str, question: str) -> str | None:
        with closing(self.connect()) as connection:
            row = connection.execute(
                "SELECT option FROM choices WHERE revision = ? AND question = ?",
                (revision, question),
            ).fetchone()
        return row[0] if row else None

    def set_wait_expired(self, revision: str, question: str, expired: bool) -> None:
        """Keep a resume hint across server restarts until the question is awaited again."""
        with closing(self.connect()) as connection, connection:
            if expired:
                connection.execute("INSERT OR IGNORE INTO expired_waits VALUES (?, ?)", (revision, question))
            else:
                connection.execute("DELETE FROM expired_waits WHERE revision = ? AND question = ?", (revision, question))

    def wait_expired(self, revision: str, question: str) -> bool:
        with closing(self.connect()) as connection:
            return connection.execute(
                "SELECT 1 FROM expired_waits WHERE revision = ? AND question = ?",
                (revision, question),
            ).fetchone() is not None

    def record(self, revision: str, question: str, option: str) -> str:
        """First choice wins, even if two requests arrive from different tabs or processes."""
        with closing(self.connect()) as connection, connection:
            connection.execute(
                "INSERT OR IGNORE INTO choices (revision, question, option) VALUES (?, ?, ?)",
                (revision, question, option),
            )
            return connection.execute(
                "SELECT option FROM choices WHERE revision = ? AND question = ?",
                (revision, question),
            ).fetchone()[0]

    @staticmethod
    def batch(connection: sqlite3.Connection, revision: str) -> dict | None:
        row = connection.execute(
            "SELECT id, actions, state, publication, applied_revision "
            "FROM batches WHERE revision = ? ORDER BY rowid DESC LIMIT 1",
            (revision,),
        ).fetchone()
        if not row:
            return None
        identifier, actions, state, publication, applied_revision = row
        result = {"batch_id": identifier, "revision": revision, "actions": json.loads(actions), "state": state}
        if state == "completed":
            result["applied_revision"] = applied_revision
            result["results"] = json.loads(publication)["last_batch"]["results"]
        return result

    @staticmethod
    def reconcile_batches(connection: sqlite3.Connection, revision: str, source_sha256: str) -> None:
        """Recover completion after publication, and retain intents from an obsolete revision."""
        connection.execute(
            "UPDATE batches SET state = 'completed' WHERE publication_sha256 = ? AND state = 'pending'",
            (source_sha256,),
        )
        connection.execute("UPDATE batches SET state = 'stale' WHERE state = 'pending' AND revision != ?", (revision,))

    @staticmethod
    def batch_retry(connection: sqlite3.Connection, identifier: str, revision: str, actions: list) -> str | None:
        """Recover the acknowledgement or reject reuse of an ID for new content."""
        payload = json.dumps(actions, sort_keys=True, separators=(",", ":"))
        existing = connection.execute("SELECT revision, actions, state FROM batches WHERE id = ?", (identifier,)).fetchone()
        if existing:
            if existing[:2] != (revision, payload):
                return "id-conflict"
            return "stale" if existing[2] == "stale" else "recorded"
        return None

    @staticmethod
    def record_batch(connection: sqlite3.Connection, identifier: str, revision: str, actions: list) -> str:
        """Record a new validated package while holding the transaction."""
        if connection.execute("SELECT 1 FROM batches WHERE state = 'pending' OR (state = 'completed' AND revision = ?)",
                              (revision,)).fetchone():
            return "busy"
        payload = json.dumps(actions, sort_keys=True, separators=(",", ":"))
        connection.execute("INSERT INTO batches (id, revision, actions, state) VALUES (?, ?, ?, 'pending')",
                           (identifier, revision, payload))
        return "recorded"

    def last_stale_batch(self) -> dict | None:
        with closing(self.connect()) as connection:
            row = connection.execute(
                "SELECT id, revision, actions FROM batches WHERE state = 'stale' ORDER BY rowid DESC LIMIT 1"
            ).fetchone()
        if row:
            return {"status": "stale", "batch_id": row[0], "revision": row[1], "actions": json.loads(row[2])}
        return None
