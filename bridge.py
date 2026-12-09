import re
import sys
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from queue import Empty, Queue

import serial

ROOT = Path(__file__).resolve().parent
HOST = "127.0.0.1"
PORT = 8000
subscribers = set()
subscribers_lock = threading.Lock()


def read_pico(pico):
    pending = bytearray()
    try:
        while True:
            chunk = pico.read_until(b"\n")
            if not chunk:
                continue
            pending.extend(chunk)
            if not pending.endswith(b"\n"):
                continue
            line = pending.decode("utf-8", errors="replace").strip()
            pending.clear()
            if not re.fullmatch(r"CASE:\d+", line):
                continue
            print(f"Pico → {line}", flush=True)
            with subscribers_lock:
                for inbox in subscribers:
                    inbox.put(line)
    except (serial.SerialException, OSError) as exc:
        print(f"Serial connection lost: {exc}", flush=True)
        print("Reconnect the Pico and restart bridge.py.", flush=True)


class Handler(SimpleHTTPRequestHandler):
    def do_POST(self):
        if self.path != "/lcd-status":
            self.send_error(404)
            return
        if self.headers.get("Origin") != f"http://{HOST}:{PORT}":
            self.send_error(403)
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self.send_error(400)
            return
        if not 1 <= length <= 32:
            self.send_error(400)
            return
        message = self.rfile.read(length).decode("ascii", errors="replace")
        if not re.fullmatch(r"LCD:(?:READY|(?:LOADING|OPEN):(?:0[1-9]|1[0-9]|2[0-3]))", message):
            self.send_error(400)
            return
        try:
            with self.server.pico_write_lock:
                self.server.pico.write((message + "\n").encode("ascii"))
        except (serial.SerialException, OSError) as exc:
            print(f"LCD write failed: {exc}", flush=True)
            self.send_error(503)
            return
        self.send_response(204)
        self.end_headers()

    def do_GET(self):
        if self.path != "/pico-events":
            return super().do_GET()
        inbox = Queue()
        with subscribers_lock:
            subscribers.add(inbox)
        try:
            self.send_response(200)
            self.send_header("Content-Type", "text/event-stream")
            self.send_header("Cache-Control", "no-cache")
            self.end_headers()
            self.wfile.write(b": connected\n\n")
            self.wfile.flush()
            while True:
                try:
                    line = inbox.get(timeout=10)
                    message = f"data: {line}\n\n".encode("utf-8")
                except Empty:
                    message = b": keepalive\n\n"
                self.wfile.write(message)
                self.wfile.flush()
        except (BrokenPipeError, ConnectionResetError):
            pass
        finally:
            with subscribers_lock:
                subscribers.discard(inbox)


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("Usage: python bridge.py /dev/cu.usbmodemYOUR_PORT")
    handler = partial(Handler, directory=str(ROOT))
    try:
        with serial.Serial(sys.argv[1], 115200, timeout=1, write_timeout=1) as pico:
            with ThreadingHTTPServer((HOST, PORT), handler) as server:
                server.pico = pico
                server.pico_write_lock = threading.Lock()
                threading.Thread(target=read_pico, args=(pico,), daemon=True).start()
                print(f"Website: http://{HOST}:{PORT}/", flush=True)
                server.serve_forever()
    except KeyboardInterrupt:
        print("\nBridge stopped.")
    except (serial.SerialException, OSError) as exc:
        raise SystemExit(f"Could not start bridge: {exc}")