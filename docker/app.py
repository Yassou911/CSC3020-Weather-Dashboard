"""Serve the static CSC3020 dashboard using Python's standard library."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from functools import partial
import os

ROOT = Path(__file__).resolve().parent.parent
if __name__ == "__main__":
    handler = partial(SimpleHTTPRequestHandler, directory=str(ROOT))
    port = int(os.environ.get("PORT", "8000"))
    print(f"Weather Dashboard listening on port {port}", flush=True)
    ThreadingHTTPServer(("0.0.0.0", port), handler).serve_forever()
