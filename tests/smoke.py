"""HTTP integration smoke test for the dashboard server."""
import subprocess
import sys
import time
import urllib.request
import os
from pathlib import Path

root = Path(__file__).resolve().parent.parent
env = dict(os.environ, PORT="18765")
server = subprocess.Popen([sys.executable, str(root / "docker/app.py")], env=env)
try:
    for _ in range(50):
        try:
            with urllib.request.urlopen("http://127.0.0.1:18765/", timeout=1) as response:
                body = response.read().decode()
                assert response.status == 200
                assert "Weather Dashboard" in body
                assert "5-day forecast" in body
                assert "Demo fallback" in body
            print("PASS: dashboard HTTP response and expected content")
            break
        except OSError:
            time.sleep(0.1)
    else:
        raise RuntimeError("Dashboard server did not respond")
finally:
    server.terminate()
    server.wait(timeout=5)
