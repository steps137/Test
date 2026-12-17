"""Serve one local decision tree and refresh its browser view as the JSON changes."""

import argparse
import errno
import json
import re
import socket
import sqlite3
import sys
from contextlib import closing
from dataclasses import dataclass
from hmac import compare_digest, digest
from hashlib import sha256
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from secrets import token_hex
from threading import Condition, Event, Lock
from time import monotonic

from choice_store import ChoiceStore, require_plain_file
from html_view import render_html
from render import Discussion, batch_target, require_id, require_object, unique_object, validate, write_view

LOOPBACK = "127.0.0.1"
NONCE = re.compile(r"[0-9a-f]{32}")


class SourceChanged(ValueError):
    """Canonical bytes changed before publication."""


def viewer_proof(key: str, purpose: str, nonce: str = "") -> str:
    """Keep browser credentials and controller proofs in separate HMAC domains."""
    return digest(bytes.fromhex(key), f"{purpose}:{nonce}".encode("ascii"), "sha256").hex()


@dataclass(frozen=True)
class Snapshot:
    """A valid JSON revision and its matching HTML."""

    source: bytes
    revision: str
    view: bytes
    focus: str | None
    options: tuple[str, ...]
    discussion: Discussion


def build_snapshot(source: bytes, choice_token: str | None = None) -> Snapshot:
    data = json.loads(source.decode("utf-8-sig"), object_pairs_hook=unique_object)
    discussion = validate(data)
    base_view = render_html(discussion, "/tree.json").encode("utf-8")
    # A viewer upgrade should also refresh a tab showing unchanged JSON.
    revision = sha256(base_view + b"\0" + source).hexdigest()
    viewer_identity = viewer_proof(choice_token, "poll") if choice_token else None
    view = render_html(
        discussion, "/tree.json", live_revision=revision, choice_token=choice_token,
        viewer_identity=viewer_identity,
    )
    options = tuple(discussion.options.get(discussion.focus, ()))
    return Snapshot(source, revision, view.encode("utf-8"), discussion.focus, options, discussion)


class LiveTree:
    """Validate the current source and coordinate receipts through its SQLite store."""

    def __init__(self, source: Path, *, accept_choices: bool = False, managed: bool = False) -> None:
        self.source = source.resolve(strict=True)
        self.view_lock = Lock()
        self.choice_ready = Condition()
        self.choices = None
        self.choice_token = None
        if accept_choices:
            require_plain_file(self.source)
            self.choices = ChoiceStore(self.source.with_suffix(".choices.sqlite3"), initialize=not managed)
            self.choice_token = viewer_proof(self.choices.viewer_key(), "browser")
        self.view = build_snapshot(self.read_source(), self.choice_token)
        self.last_read = self.view.source

    def read_source(self) -> bytes:
        if self.choice_token:
            require_plain_file(self.source)
        return self.source.read_bytes()

    def snapshot(self) -> Snapshot:
        with self.view_lock:
            try:
                updated = self.read_source()
            except (OSError, ValueError):
                return self.view
            if updated != self.last_read:
                self.last_read = updated
                try:
                    self.view = build_snapshot(updated, self.choice_token)
                except ValueError as error:
                    print(f"Сохраняю предыдущую версию дерева. Ошибка чтения JSON — {error}", file=sys.stderr)
            return self.view

    def current_choice(self, question: str, revision: str) -> Snapshot | None:
        """Reject choices against the cached preview while the source is missing or invalid."""
        view = self.snapshot()
        if view.discussion.version >= 3 or view.focus != question or view.revision != revision:
            return None
        return self.checked_view(view)

    def checked_view(self, view: Snapshot) -> Snapshot | None:
        """Recheck canonical bytes before acting on a cached preview."""
        try:
            return view if self.read_source() == view.source else None
        except (OSError, ValueError):
            return None

    def wait_for_choice(self, question: str, revision: str, timeout: int, cancelled: Event) -> dict:
        """Await one receipt without removing it. A retry can recover the same result."""
        if not self.choices:
            raise ValueError("This viewer is read-only")
        deadline = monotonic() + timeout
        with self.choice_ready:
            if not self.current_choice(question, revision):
                return {"status": "stale"}
            self.choices.set_wait_expired(revision, question, False)
            while not cancelled.is_set():
                if not self.current_choice(question, revision):
                    return {"status": "stale"}
                option = self.choices.get(revision, question)
                if option is not None:
                    if self.current_choice(question, revision):
                        return {"status": "choice", "question": question, "revision": revision, "option": option}
                    return {"status": "stale"}
                remaining = deadline - monotonic()
                if remaining <= 0:
                    self.choices.set_wait_expired(revision, question, True)
                    return {"status": "timeout"}
                self.choice_ready.wait(min(0.25, remaining))
            self.choices.set_wait_expired(revision, question, True)
        return {"status": "cancelled"}

    def recent_receipt(self, view: Snapshot) -> dict:
        """Expose whether this revision has a receipt and its MCP wait has elapsed."""
        with self.choice_ready:
            option = self.choices.get(view.revision, view.focus) if view.focus else None
            return {
                "revision": view.revision,
                "option": option,
                "resumeRequired": bool(option and self.choices.wait_expired(view.revision, view.focus)),
            }

    def batch_status(self, revision: str) -> dict:
        """Expose pending or stale intents without consuming a durable receipt."""
        with closing(self.choices.connect()) as connection, connection:
            connection.execute("BEGIN IMMEDIATE")
            view = self.checked_view(self.snapshot())
            if view:
                self.choices.reconcile_batches(connection, view.revision, sha256(view.source).hexdigest())
            receipt = self.choices.batch(connection, revision)
        if receipt:
            status = receipt["state"]
            if status == "pending":
                status = "batch" if view else "stale"
            return {"status": status, **receipt}
        return {"status": "waiting" if view and view.discussion.version == 3 and view.revision == revision else "stale"}

    def wait_for_batch(self, revision: str, timeout: int, cancelled: Event) -> dict:
        """Poll the shared store until a receipt, revision change, timeout or cancellation."""
        deadline = monotonic() + timeout
        while not cancelled.is_set():
            receipt = self.batch_status(revision)
            if receipt["status"] != "waiting":
                return receipt
            remaining = deadline - monotonic()
            if remaining <= 0:
                return {"status": "timeout"}
            cancelled.wait(min(remaining, 0.25))
        return {"status": "cancelled"}

    def receive_batch(self, revision: str, identifier: str, actions: list) -> dict:
        """Validate every action against one live revision before saving the receipt."""
        with closing(self.choices.connect()) as connection, connection:
            connection.execute("BEGIN IMMEDIATE")
            view = self.checked_view(self.snapshot())
            if view:
                self.choices.reconcile_batches(connection, view.revision, sha256(view.source).hexdigest())
            status = self.choices.batch_retry(connection, identifier, revision, actions)
            if status is not None:
                return {"status": status, "batch_id": identifier, "revision": revision}
            if not view:
                return {"status": "stale"}
            if (view.revision != revision or view.discussion.version != 3
                    or not all(view.discussion.permits(action) for action in actions)):
                status = "stale"
            else:
                status = self.choices.record_batch(connection, identifier, revision, actions)
        return {"status": status, "batch_id": identifier, "revision": revision}

    def apply_batch(self, revision: str, identifier: str, updated: dict) -> dict:
        """Publish one validated resolution and recover its acknowledgement on retry.

        SQLite serializes cooperating writers. The last byte check limits the race
        against an external editor that does not use the store.
        """
        proposed = validate(updated)
        with closing(self.choices.connect()) as connection, connection:
            connection.execute("BEGIN IMMEDIATE")
            view = self.checked_view(self.snapshot())
            if not view:
                return {"status": "stale"}
            self.choices.reconcile_batches(connection, view.revision, sha256(view.source).hexdigest())
            receipt = self.choices.batch(connection, revision)
            if not receipt or receipt["batch_id"] != identifier:
                return {"status": "stale"}
            publication, saved_revision = connection.execute(
                "SELECT publication, applied_revision FROM batches WHERE id = ?", (identifier,),
            ).fetchone()
            if publication is not None and receipt["state"] in {"pending", "completed"}:
                if json.dumps(json.loads(publication), sort_keys=True) != json.dumps(updated, sort_keys=True):
                    return {"status": "conflict", "revision": saved_revision, "reason": "different-tree"}
            if receipt["state"] == "completed":
                return {"status": "completed", "revision": receipt["applied_revision"]}
            if view.revision != revision or receipt["state"] != "pending":
                return {"status": "stale", "actions": receipt["actions"]}
            if publication is None:
                verify_batch_update(view.discussion, proposed, receipt)
                source = json.dumps(updated, ensure_ascii=False, indent=2) + "\n"
                published = build_snapshot(source.encode("utf-8"), self.choice_token)
                connection.execute(
                    "UPDATE batches SET publication = ?, publication_sha256 = ?, applied_revision = ? WHERE id = ?",
                    (source, sha256(published.source).hexdigest(), published.revision, identifier),
                )

        # Commit the exact intended bytes before any filesystem mutation. A retry
        # after publication can finish the receipt by matching the byte digest.
        with closing(self.choices.connect()) as connection, connection:
            connection.execute("BEGIN IMMEDIATE")
            view = self.checked_view(self.snapshot())
            if not view:
                return {"status": "stale"}
            self.choices.reconcile_batches(connection, view.revision, sha256(view.source).hexdigest())
            receipt = self.choices.batch(connection, revision)
            if not receipt or receipt["batch_id"] != identifier:
                return {"status": "stale"}
            if receipt["state"] == "completed":
                return {"status": "completed", "revision": receipt["applied_revision"]}
            if receipt["state"] != "pending" or view.revision != revision:
                return {"status": "stale", "actions": receipt["actions"]}
            source, fingerprint, applied_revision = connection.execute(
                "SELECT publication, publication_sha256, applied_revision FROM batches WHERE id = ?", (identifier,),
            ).fetchone()
            def check_current() -> None:
                if not self.checked_view(view):
                    raise SourceChanged("The tree changed before publication")

            try:
                write_view(self.source, source, guard=check_current)
            except SourceChanged:
                return {"status": "stale", "actions": receipt["actions"]}
            self.choices.reconcile_batches(connection, applied_revision, fingerprint)
            return {"status": "completed", "revision": applied_revision}


def verify_batch_update(before: Discussion, after: Discussion, receipt: dict) -> None:
    """Bind recorded outcomes to submitted intents and enforce owner attribution."""
    result = after.last_batch
    if (after.version != 3 or not result or result["batch_id"] != receipt["batch_id"]
            or result["base_revision"] != receipt["revision"]):
        raise ValueError("The tree must acknowledge the exact batch and base revision")
    submitted = {batch_target(action): action for action in receipt["actions"]}
    results = {batch_target(item): item for item in result["results"]}
    if submitted.keys() != results.keys():
        raise ValueError("Report one outcome for each submitted action")
    if any(results[target]["kind"] != action["kind"] for target, action in submitted.items()):
        raise ValueError("The outcome must describe the submitted action")
    verify_group_scope(before, after, submitted, results)
    actions = {identifier: action for (scope, identifier), action in submitted.items() if scope == "question"}
    outcomes = {identifier: item for (scope, identifier), item in results.items() if scope == "question"}
    delegated_scopes = {
        target for target, action in submitted.items()
        if target[0] != "question" and action["kind"] == "delegate"
        and results[target]["status"] == "completed"
    }
    for question, action in actions.items():
        outcome = outcomes[question]
        old = before.decisions[question].get("selection")
        new = after.decisions.get(question, {}).get("selection")
        if outcome["status"] == "applied":
            expected = {"choose": "owner", "delegate": "delegated"}.get(action["kind"])
            if not expected or not new or new["by"] != expected or new["option"] != action.get("option", new["option"]):
                raise ValueError("The applied action must match its recorded selection")
            if expected == "owner" and before.options[question][new["option"]] != after.options[question][new["option"]]:
                raise ValueError("An owner choice applies only to the option that was shown")
        elif new and new != old:
            raise ValueError("An unresolved or exploratory action cannot change the selection")
        if action["kind"] == "more" and any(
            after.options.get(question, {}).get(option_id) != option
            for option_id, option in before.options[question].items()
        ):
            raise ValueError("Exploration must preserve previous alternatives")
    for question, decision in before.decisions.items():
        old = decision.get("selection")
        previous = decision.get("previous_selection")
        if not (old or previous):
            continue
        updated = after.decisions.get(question, {})
        new = updated.get("selection")
        saved_previous = updated.get("previous_selection")
        direct = outcomes.get(question, {}).get("status") == "applied"
        if old and not direct and new != old and saved_previous != old:
            raise ValueError("Preserve a superseded resolution and its original attribution")
        if previous and not new and saved_previous != previous:
            raise ValueError("Preserve an unresolved question's previous resolution")
        preserved = old if old and new == old else saved_previous
        if (preserved and (preserved == old or preserved == previous)
                and before.options[question][preserved["option"]] != after.options[question][preserved["option"]]):
            raise ValueError("Retaining a resolution requires retaining the selected option")
    for question, decision in after.decisions.items():
        choice = decision.get("selection")
        old = before.decisions.get(question, {}).get("selection")
        if (choice and choice["by"] == "owner" and choice != old
                and (actions.get(question, {}).get("kind") != "choose" or outcomes[question]["status"] != "applied")):
            raise ValueError("A new owner selection requires a submitted choice")
        if choice and choice["by"] == "delegated" and choice != old:
            direct = actions.get(question, {}).get("kind") == "delegate" and outcomes[question]["status"] == "applied"
            scoped_grant = (
                before.states.get(question) == "open" and after.states.get(question) == "accepted"
                and any(before.scope_has_question(target, question) and after.scope_has_question(target, question)
                        for target in delegated_scopes)
            )
            original_topic = before.decisions.get(question, decision).get("topic")
            topic = before.agenda.get(original_topic, {})
            topic_grant = topic.get("status") == "delegated" and original_topic == decision.get("topic")
            if not direct and not scoped_grant and not topic_grant:
                raise ValueError("A delegated resolution requires an explicit delegation")


def verify_group_scope(before: Discussion, after: Discussion, submitted: dict, results: dict) -> None:
    """Check expansion outcomes and keep group-only packages within their scopes."""
    requested = {target for target in submitted if target[0] != "question"}
    if not requested:
        return
    completed = {target for target in requested if results[target]["status"] == "completed"}
    expanded = {target for target in completed if submitted[target]["kind"] == "more"}
    new_questions = after.decisions.keys() - before.decisions.keys()
    new_folders = after.folders.keys() - before.folders.keys()
    for target in expanded:
        if not (any(after.scope_has_question(target, question) for question in new_questions)
                or any(after.scope_has_folder(target, child) for child in new_folders)):
            raise ValueError("Exploration reported an addition outside the requested group")
    if any(scope == "question" for scope, _ in submitted):
        return
    if before.agenda != after.agenda or any(after.folders.get(identifier) != record
                                          for identifier, record in before.folders.items()):
        raise ValueError("A group package must preserve the existing agenda and folder layout")
    for question, record in before.decisions.items():
        current = after.decisions.get(question)
        scopes = {target for target in requested if before.scope_has_question(target, question)}
        if not scopes and current != record:
            raise ValueError("A group package cannot change a question outside its requested groups")
        if scopes and (current is None or not any(after.scope_has_question(target, question) for target in scopes)):
            raise ValueError("Existing questions must stay in their requested groups")
        if record.get("selection") and current.get("selection") != record["selection"]:
            raise ValueError("A group package must preserve previously accepted choices")
    if (any(not any(after.scope_has_question(target, question) for target in completed) for question in new_questions)
            or any(not any(after.scope_has_folder(target, child) for target in expanded) for child in new_folders)):
        raise ValueError("A group package cannot add content outside its completed requests")


def parse_batch(data: dict) -> tuple[str, str, list]:
    record = require_object(data, "batch", "revision batch_id actions")
    revision, identifier, actions = (record[key] for key in ("revision", "batch_id", "actions"))
    if (not isinstance(revision, str) or not re.fullmatch(r"[0-9a-f]{64}", revision)
            or not isinstance(identifier, str) or not NONCE.fullmatch(identifier)
            or not isinstance(actions, list) or not 1 <= len(actions) <= 64):
        raise ValueError("Invalid batch header")
    seen = set()
    for action in actions:
        action = require_object(action, "batch action", "kind", "question folder topic option reconsider")
        kind = action["kind"]
        scope, target_id = batch_target(action)
        if kind == "choose" and scope == "question":
            require_id(action.get("option"), "batch option")
            if "reconsider" in action and action["reconsider"] is not True:
                raise ValueError("Reconsider must be explicit")
        elif kind not in ("more", "delegate") or set(action) != {"kind", scope}:
            raise ValueError("Invalid batch action")
        if (scope, target_id) in seen:
            raise ValueError("Only one action per question, folder or topic is allowed")
        seen.add((scope, target_id))
    return revision, identifier, actions


class TreeServer(LiveTree, ThreadingHTTPServer):
    """Host one loopback viewer. Managed viewers live independently of MCP stdio."""

    def __init__(
        self, source: Path, port: int, *, accept_choices: bool = False, managed: bool = False
    ) -> None:
        super().__init__(source, accept_choices=accept_choices, managed=managed)
        self.viewer_key = self.choices.viewer_key() if managed else None
        self.instance = token_hex(16)
        self.stop_requested = Event()
        self.stop_response_sent = Event()
        self.timeout = 0.5
        ThreadingHTTPServer.__init__(self, (LOOPBACK, port), TreeRequest)

    def server_bind(self) -> None:
        if hasattr(socket, "SO_EXCLUSIVEADDRUSE"):
            self.allow_reuse_address = False
            self.socket.setsockopt(socket.SOL_SOCKET, socket.SO_EXCLUSIVEADDRUSE, 1)
        super().server_bind()

    @property
    def origin(self) -> str:
        return f"http://{LOOPBACK}:{self.server_port}"

    def run_managed(self) -> None:
        """Keep this discussion available between visits until an authenticated stop."""
        try:
            while not self.stop_requested.is_set():
                if self.choices and not self.source.exists() and not self.choices.path.exists():
                    break
                self.handle_request()
        except (OSError, ValueError):
            if not self.stop_requested.is_set():
                raise
        finally:
            if self.stop_requested.is_set():
                self.stop_response_sent.wait(2)


class TreeRequest(BaseHTTPRequestHandler):
    """Expose only this tree, its version, and its validated JSON."""

    server: TreeServer

    def do_GET(self) -> None:
        if self.headers.get("Host") != self.server.origin.removeprefix("http://"):
            self.send_error(400)
            return
        if self.path.startswith("/_viewer/") and self.server.viewer_key:
            nonce = self.path.removeprefix("/_viewer/")
            if NONCE.fullmatch(nonce):
                proof = viewer_proof(self.server.viewer_key, self.server.instance, nonce)
                self.send_choice(200, {"instance": self.server.instance, "proof": proof})
                return
        if self.path == "/choice" and self.server.choices:
            if not self.has_choice_token():
                self.send_error(403)
                return
            view = self.server.snapshot()
            if view.discussion.version >= 3:
                self.send_error(404)
                return
            try:
                receipt = self.server.recent_receipt(view)
            except (sqlite3.Error, OSError, ValueError):
                self.send_choice(503, {"status": "unavailable"})
                return
            self.send_choice(200, receipt)
            return
        if self.path == "/batch" and self.server.choices:
            if not self.has_choice_token():
                self.send_error(403)
                return
            try:
                receipt = self.server.batch_status(self.server.snapshot().revision)
            except (sqlite3.Error, OSError, ValueError):
                self.send_choice(503, {"status": "unavailable"})
                return
            self.send_choice(200, receipt)
            return
        if self.path not in ("/", "/revision", "/tree.json", "/tree.html"):
            self.send_error(404)
            return
        snapshot = self.server.snapshot()
        if self.path == "/":
            body, content_type = snapshot.view, "text/html"
        elif self.path == "/tree.html":
            body, content_type = render_html(snapshot.discussion).encode("utf-8"), "text/html"
        elif self.path == "/revision":
            body, content_type = snapshot.revision.encode("ascii"), "text/plain"
        else:
            body, content_type = snapshot.source, "application/json"
        self.send_body(200, body, content_type)

    def do_POST(self) -> None:
        """Record a choice from the trusted loopback page for its exact open question."""
        server = self.server
        if self.path == "/_viewer/stop" and server.viewer_key:
            nonce = self.headers.get("X-Viewer-Nonce", "")
            proof = self.headers.get("X-Viewer-Proof", "")
            if (self.headers.get("Host") == server.origin.removeprefix("http://")
                    and NONCE.fullmatch(nonce) and proof.isascii()
                    and compare_digest(proof, viewer_proof(server.viewer_key, "stop-" + server.instance, nonce))):
                server.stop_requested.set()
                try:
                    server.server_close()
                    self.send_choice(200, {"status": "stopped"})
                finally:
                    server.stop_response_sent.set()
            else:
                self.send_error(403)
            return
        if self.path not in ("/choice", "/batch") or not server.choices:
            self.send_error(404)
            return
        if (self.headers.get("Host") != server.origin.removeprefix("http://")
                or self.headers.get("Origin") != server.origin
                or not self.has_choice_token()):
            self.send_error(403)
            return
        if self.headers.get_content_type() != "application/json":
            self.send_error(415)
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
            limit = 16384 if self.path == "/batch" else 1024
            if not 0 < length <= limit:
                raise ValueError("Invalid choice size")
            self.connection.settimeout(5)
            payload = self.rfile.read(length)
            if len(payload) != length:
                raise ValueError("Incomplete request")
            data = json.loads(payload, object_pairs_hook=unique_object)
            if self.path == "/batch":
                batch = parse_batch(data)
            else:
                self.record_choice(data)
                return
        except (ValueError, OSError):
            self.send_error(400)
            return
        try:
            receipt = server.receive_batch(*batch)
        except (sqlite3.Error, OSError, ValueError):
            self.send_choice(503, {"status": "unavailable"})
            return
        self.send_choice(200 if receipt["status"] == "recorded" else 409, receipt)

    def record_choice(self, data: object) -> None:
        server = self.server
        try:
            if not isinstance(data, dict) or data.keys() != {"question", "revision", "option"}:
                raise ValueError("Invalid choice record")
            question, revision, option = (data[key] for key in ("question", "revision", "option"))
            if not all(isinstance(value, str) for value in (question, revision, option)):
                raise ValueError("Invalid choice fields")
        except (ValueError, OSError):
            self.send_error(400)
            return
        try:
            with server.choice_ready:
                view = server.current_choice(question, revision)
                if not view or option not in view.options:
                    self.send_choice(409, {"status": "stale"})
                    return
                stored = server.choices.record(revision, question, option)
                server.choice_ready.notify_all()
                if not server.current_choice(question, revision):
                    self.send_choice(409, {"status": "stale"})
                    return
                resume_required = server.choices.wait_expired(revision, question)
        except (sqlite3.Error, OSError, ValueError):
            self.send_choice(503, {"status": "unavailable"})
            return
        self.send_choice(200 if stored == option else 409, {
            "status": "recorded", "option": stored, "resumeRequired": resume_required,
        })

    def has_choice_token(self) -> bool:
        token = self.headers.get("X-Tree-Token", "")
        return token.isascii() and compare_digest(token, self.server.choice_token)

    def send_choice(self, status: int, data: dict) -> None:
        self.send_body(status, json.dumps(data).encode("utf-8"), "application/json")

    def send_body(self, status: int, body: bytes, content_type: str) -> None:
        self.send_response(status)
        self.send_header("Content-Type", f"{content_type}; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Cross-Origin-Resource-Policy", "same-origin")
        if self.path == "/revision" and self.server.choice_token:
            self.send_header("X-Tree-Identity", viewer_proof(self.server.choice_token, "poll"))
        if self.server.choices and content_type == "text/html":
            self.send_header("Content-Security-Policy", "frame-ancestors 'none'")
            self.send_header("X-Frame-Options", "DENY")
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, format: str, *args: object) -> None:
        """Avoid logging a line for each automatic revision check."""


def main() -> int:
    parser = argparse.ArgumentParser(description="Открыть живой просмотр одного локального дерева.")
    parser.add_argument("source", type=Path, help="JSON с исходным деревом")
    parser.add_argument("--port", type=int, default=0, help="локальный порт; 0 — выбрать свободный")
    parser.add_argument("--managed", action="store_true", help=argparse.SUPPRESS)
    args = parser.parse_args()
    if not 0 <= args.port <= 65535:
        parser.error("порт должен быть в диапазоне 0–65535")

    try:
        try:
            server = TreeServer(args.source, args.port, accept_choices=args.managed, managed=args.managed)
        except OSError as error:
            occupied = error.errno in {errno.EADDRINUSE, 10048, 10013} or getattr(error, "winerror", None) in {10048, 10013}
            if not (args.managed and args.port and occupied):
                raise
            server = TreeServer(args.source, 0, accept_choices=True, managed=True)
        with server:
            if args.managed:
                print(server.server_port, flush=True)
                server.run_managed()
            else:
                print(server.origin + "/", flush=True)
                server.serve_forever()
    except KeyboardInterrupt:
        return 0
    except (OSError, ValueError) as error:
        print(f"Ошибка — {error}", file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
