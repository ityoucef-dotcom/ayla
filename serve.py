"""Tiny static server for Ayla's World – lets you open the app on your iPhone over Wi-Fi.

    py serve.py            # serves on port 8780
    py serve.py 9000       # custom port

On the iPhone (same Wi-Fi) open the printed address in Safari, then Share -> Add to Home Screen.
Note: offline caching (service worker) needs HTTPS; over plain http the app still runs and saves
data on the phone, it just needs this server (or a hosted copy) to load.
"""
import http.server
import os
import socket
import sys


def lan_ips():
    ips = set()
    try:
        for info in socket.getaddrinfo(socket.gethostname(), None, socket.AF_INET):
            ip = info[4][0]
            if not ip.startswith("127."):
                ips.add(ip)
    except OSError:
        pass
    return sorted(ips)


class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".js": "text/javascript",
        ".webmanifest": "application/manifest+json",
    }

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def do_POST(self):  # dev only: tools/phrases.html saves the list of sentences to record
        if self.path != "/__phrases" or self.client_address[0] not in ("127.0.0.1", "::1"):
            self.send_error(403)
            return
        data = self.rfile.read(int(self.headers.get("Content-Length", 0)))
        with open(os.path.join("tools", "phrases.json"), "wb") as f:
            f.write(data)
        self.send_response(204)
        self.end_headers()

    def log_message(self, fmt, *args):  # keep the console quiet
        pass


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8780
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    print("\n  Ayla's World is running.  Press Ctrl+C to stop.\n")
    print(f"  On this PC:      http://localhost:{port}")
    for ip in lan_ips():
        print(f"  On your iPhone:  http://{ip}:{port}")
    print()
    http.server.ThreadingHTTPServer(("0.0.0.0", port), Handler).serve_forever()
