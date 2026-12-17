"""Attach to a per-tree loopback viewer and recover its address across MCP sessions."""

import json
import os
import subprocess
import sys
from contextlib import closing
from hmac import compare_digest
from http.client import HTTPConnection, HTTPException
from pathlib import Path
from queue import Empty, Queue
from secrets import token_hex
from threading import Thread

from choice_store import ChoiceStore

from serve_tree import LOOPBACK, NONCE, LiveTree, viewer_proof

STARTUP_SECONDS = 5


def control_request(port: int, method: str, path: str, headers: dict | None = None) -> dict:
    """Read a bounded loopback response directly; HTTP redirects are never followed."""
    with closing(HTTPConnection(LOOPBACK, port, timeout=0.5)) as connection:
        connection.request(method, path, headers=headers or {})
        response = connection.getresponse()
        if response.status != 200:
            raise ValueError("Viewer did not acknowledge the request")
        result = json.loads(response.read(1024))
        if not isinstance(result, dict):
            raise ValueError("Invalid viewer response")
        return result


def identify(port: int, key: str) -> str | None:
    """Prove ownership without handing the other listener a reusable credential."""
    nonce = token_hex(16)
    try:
        data = control_request(port, "GET", f"/_viewer/{nonce}")
        instance, proof = data.get("instance"), data.get("proof")
        if (isinstance(instance, str) and NONCE.fullmatch(instance)
                and isinstance(proof, str) and proof.isascii()
                and compare_digest(proof, viewer_proof(key, instance, nonce))):
            return instance
    except (OSError, HTTPException, ValueError):
        pass
    return None


def start_viewer(source: Path, port: int, key: str) -> tuple[int, str]:
    """Start a viewer without holding the MCP pipes; terminate only our failed child."""
    script = Path(__file__).with_name("serve_tree.py").resolve()
    detached = (
        {"creationflags": subprocess.DETACHED_PROCESS | subprocess.CREATE_NEW_PROCESS_GROUP}
        if os.name == "nt" else {"start_new_session": True}
    )
    process = subprocess.Popen(
        [sys.executable, "-B", str(script), str(source), "--managed", "--port", str(port)],
        stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL,
        text=True, **detached,
    )
    ready = Queue(maxsize=1)
    Thread(target=lambda: ready.put(process.stdout.readline()), daemon=True).start()
    verified = False
    try:
        selected = int(ready.get(timeout=STARTUP_SECONDS))
        instance = identify(selected, key)
        if not instance:
            raise ValueError("Started viewer failed its identity check")
        verified = True
        return selected, instance
    except (Empty, ValueError) as error:
        raise ValueError("Could not start the local tree viewer") from error
    finally:
        if not verified:
            process.kill()
            process.wait(timeout=STARTUP_SECONDS)
        process.stdout.close()


def open_viewer(tree: LiveTree) -> dict:
    """Serialize concurrent launches for this tree and prefer the last verified port."""
    key = tree.choices.viewer_key()
    with closing(tree.choices.connect()) as connection, connection:
        connection.execute("BEGIN IMMEDIATE")
        port = connection.execute("SELECT port FROM viewer WHERE id = 1").fetchone()[0]
        instance = identify(port, key) if port else None
        status = "reused"
        if not instance:
            selected, instance = start_viewer(tree.source, port or 0, key)
            status = "opened" if port is None else "recovered" if port == selected else "moved"
            port = selected
            connection.execute("UPDATE viewer SET port = ? WHERE id = 1", (port,))
    return {"url": f"http://{LOOPBACK}:{port}/", "viewer": instance, "viewer_status": status}


def stop_viewer(store: ChoiceStore) -> dict:
    """Stop the proven listener while retaining its preferred address and receipts."""
    key = store.viewer_key()
    with closing(store.connect()) as connection:
        port = connection.execute("SELECT port FROM viewer WHERE id = 1").fetchone()[0]
    instance = identify(port, key) if port else None
    if not instance:
        return {"status": "unavailable"}
    nonce = token_hex(16)
    return control_request(port, "POST", "/_viewer/stop", {
        "X-Viewer-Nonce": nonce,
        "X-Viewer-Proof": viewer_proof(key, "stop-" + instance, nonce),
    })
