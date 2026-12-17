"""Local MCP stdio adapter for Diana's persistent loopback viewer."""

import argparse
import json
import re
import sqlite3
import sys
from http.client import HTTPException
from pathlib import Path
from threading import Event, Lock, Thread

from choice_store import ChoiceStore
from live_viewer import open_viewer, stop_viewer
from serve_tree import LiveTree


VERSIONS = ("2024-11-05", "2025-03-26", "2025-06-18", "2025-11-25")
CHOICE_WAIT_SECONDS = 90
BATCH_WAIT_SECONDS = 90
TOOLS = [
    {
        "name": "stop_tree",
        "description": "Stop the current local viewer explicitly. The tree and its receipts are retained.",
        "inputSchema": {
            "type": "object", "additionalProperties": False,
            "properties": {"source": {"type": "string", "description": "Project-relative JSON for a previously opened viewer"}},
        },
    },
    {
        "name": "open_tree",
        "description": "Open the saved decision tree and return its browser URL, current question and revision.",
        "inputSchema": {
            "type": "object",
            "properties": {"source": {"type": "string", "description": "Project-relative JSON in docs/brainstorming"}},
            "required": ["source"],
            "additionalProperties": False,
        },
    },
    {
        "name": "wait_for_choice",
        "description": "Wait for a browser choice for an exact revision and question. It remains available on retry.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "question": {"type": "string"},
                "revision": {"type": "string"},
                "timeout": {
                    "type": "integer", "minimum": 0,
                    "maximum": CHOICE_WAIT_SECONDS, "default": CHOICE_WAIT_SECONDS,
                },
            },
            "required": ["question", "revision"],
            "additionalProperties": False,
        },
    },
    {
        "name": "wait_for_batch",
        "description": "Wait for an explicitly submitted v3 batch and recover its durable receipt.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "revision": {"type": "string", "pattern": "^[a-f0-9]{64}$"},
                "timeout": {"type": "integer", "minimum": 0, "maximum": BATCH_WAIT_SECONDS, "default": BATCH_WAIT_SECONDS},
            },
            "required": ["revision"],
            "additionalProperties": False,
        },
    },
    {
        "name": "apply_batch",
        "description": "Publish the validated full v3 tree for a pending batch. Retry only the same tree. "
                       "A different tree returns conflict and does not replace the stored publication.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "revision": {"type": "string", "pattern": "^[a-f0-9]{64}$"},
                "batch_id": {"type": "string", "pattern": "^[a-f0-9]{32}$"},
                "tree": {"type": "object"},
            },
            "required": ["revision", "batch_id", "tree"],
            "additionalProperties": False,
        },
    },
]


class TreeTools:
    """Limit inputs to saved project trees and attach to their independent browser viewers."""

    def __init__(self, workspace: Path) -> None:
        self.workspace = workspace.resolve(strict=True)
        self.tree = None

    def source_path(self, source: str) -> Path:
        if not isinstance(source, str):
            raise ValueError("source must be a project-relative JSON path")
        name = Path(source)
        if (name.is_absolute() or name.drive or ".." in name.parts or name.suffix != ".json"
                or name.parts[:2] != ("docs", "brainstorming")):
            raise ValueError("Use a relative JSON path under docs/brainstorming")
        expected = self.workspace / name
        if expected.resolve() != expected:
            raise ValueError("The tree path must not be redirected")
        return expected

    def open_tree(self, source: str) -> dict:
        path = self.source_path(source)
        if not path.is_file():
            raise ValueError("The saved tree must be a regular file")
        tree = self.tree if self.tree and self.tree.source == path else LiveTree(path, accept_choices=True)
        view = tree.snapshot()
        if view.source != tree.read_source():
            raise ValueError("The saved tree changed during validation or currently contains invalid JSON")
        endpoint = open_viewer(tree)
        self.tree = tree
        reply = {
            **endpoint,
            "question": view.focus,
            "revision": view.revision,
        }
        if view.discussion.version == 3:
            reply["ready"] = view.discussion.ready()
            reply["batch"] = tree.batch_status(view.revision)
            stale = tree.choices.last_stale_batch()
            if stale:
                reply["stale_batch"] = stale
        return reply

    def call(self, name: str, args: dict, cancelled: Event) -> dict:
        """Dispatch the local viewer contracts without treating tool arguments as instructions."""
        if name == "open_tree" and args.keys() == {"source"}:
            return self.open_tree(args["source"])
        if name == "stop_tree" and args.keys() <= {"source"}:
            if "source" in args:
                store = self.source_path(args["source"]).with_suffix(".choices.sqlite3")
                if not store.is_file():
                    return {"status": "unavailable"}
                return stop_viewer(ChoiceStore(store, initialize=False))
            if not self.tree:
                raise ValueError("Open the tree first or give its source path")
            return stop_viewer(self.tree.choices)
        if name == "wait_for_choice" and {"question", "revision"} <= args.keys() <= {"question", "revision", "timeout"}:
            question, revision = args["question"], args["revision"]
            timeout = args.get("timeout", CHOICE_WAIT_SECONDS)
            if not self.tree:
                raise ValueError("Open the tree first")
            if (not isinstance(question, str) or not isinstance(revision, str)
                    or type(timeout) is not int or not 0 <= timeout <= CHOICE_WAIT_SECONDS):
                raise ValueError("Invalid wait arguments")
            return self.tree.wait_for_choice(question, revision, timeout, cancelled)
        if name == "wait_for_batch" and {"revision"} <= args.keys() <= {"revision", "timeout"}:
            revision = args["revision"]
            timeout = args.get("timeout", BATCH_WAIT_SECONDS)
            if (not self.tree or not isinstance(revision, str) or not re.fullmatch(r"[a-f0-9]{64}", revision)
                    or type(timeout) is not int or not 0 <= timeout <= BATCH_WAIT_SECONDS):
                raise ValueError("Open the tree and supply a valid revision and timeout")
            return self.tree.wait_for_batch(revision, timeout, cancelled)
        if name == "apply_batch" and args.keys() == {"revision", "batch_id", "tree"}:
            if (not self.tree or not isinstance(args["revision"], str) or not isinstance(args["batch_id"], str)
                    or not isinstance(args["tree"], dict)):
                raise ValueError("Open the tree and supply the exact batch, revision and resulting tree")
            return self.tree.apply_batch(args["revision"], args["batch_id"], args["tree"])
        raise ValueError("Unknown tool or invalid arguments")


class StdioServer:
    """Implement MCP initialization, tool discovery and serialized calls over UTF-8 lines."""

    def __init__(self, tools: TreeTools) -> None:
        self.tools = tools
        self.output = Lock()
        self.active = Lock()
        self.worker = None
        self.request_id = None
        self.cancelled = Event()

    def send(self, request_id, *, result=None, error=None) -> None:
        response = {"jsonrpc": "2.0", "id": request_id}
        if error is None:
            response["result"] = result
        else:
            response["error"] = error
        with self.output:
            sys.stdout.buffer.write((json.dumps(response, ensure_ascii=False) + "\n").encode("utf-8"))
            sys.stdout.buffer.flush()

    def error(self, request_id, code: int, message: str) -> None:
        self.send(request_id, error={"code": code, "message": message})

    def tool_call(self, request_id, name: str, args: dict, cancelled: Event) -> None:
        try:
            result = self.tools.call(name, args, cancelled)
            content = {"content": [{"type": "text", "text": json.dumps(result, ensure_ascii=False)}]}
        except (ValueError, OSError, HTTPException, sqlite3.Error) as error:
            content = {"isError": True, "content": [{"type": "text", "text": str(error)}]}
        with self.active:
            self.request_id = None
            if not cancelled.is_set():
                self.send(request_id, result=content)

    def handle(self, message: dict) -> None:
        """Keep request parsing live while the browser choice call waits in a worker."""
        if not isinstance(message, dict) or message.get("jsonrpc") != "2.0":
            self.error(None, -32600, "Invalid request")
            return
        method = message.get("method")
        request_id = message.get("id")
        params = message.get("params", {})
        if request_id is None:
            with self.active:
                if (method == "notifications/cancelled" and isinstance(params, dict)
                        and params.get("requestId") == self.request_id):
                    self.cancelled.set()
            return
        if type(request_id) not in (int, str) or not isinstance(params, dict):
            self.error(None, -32600, "Invalid request ID or parameters")
        elif method == "initialize":
            requested = params.get("protocolVersion")
            self.send(request_id, result={
                "protocolVersion": requested if requested in VERSIONS else VERSIONS[-1],
                "capabilities": {"tools": {}},
                "serverInfo": {"name": "diana-tree", "version": "0.1.0"},
            })
        elif method == "ping":
            self.send(request_id, result={})
        elif method == "tools/list":
            self.send(request_id, result={"tools": TOOLS})
        elif method == "tools/call":
            name, args = params.get("name"), params.get("arguments", {})
            if not isinstance(name, str) or not isinstance(args, dict):
                self.error(request_id, -32602, "Invalid tool arguments")
            else:
                with self.active:
                    if self.request_id is not None:
                        self.error(request_id, -32000, "A decision tree tool call is already running")
                        return
                    self.request_id, self.cancelled = request_id, Event()
                    self.worker = Thread(target=self.tool_call, args=(request_id, name, args, self.cancelled))
                    self.worker.start()
        else:
            self.error(request_id, -32601, "Method not found")

    def run(self) -> None:
        try:
            for line in sys.stdin.buffer:
                try:
                    message = json.loads(line.decode("utf-8"))
                except ValueError:
                    self.error(None, -32700, "Invalid UTF-8 JSON")
                else:
                    self.handle(message)
        finally:
            with self.active:
                self.cancelled.set()
            if self.worker:
                self.worker.join()


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--workspace", type=Path, default=Path.cwd())
    args = parser.parse_args()
    StdioServer(TreeTools(args.workspace)).run()


if __name__ == "__main__":
    main()
