import http.server
import socketserver
import os
import sys
import mimetypes
import webbrowser
import threading
import time
import urllib.parse

PORT = int(sys.argv[1]) if len(sys.argv) > 1 and sys.argv[1].isdigit() else 3000
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

mimetypes.add_type('application/javascript', '.js')
mimetypes.add_type('text/css', '.css')
mimetypes.add_type('image/svg+xml', '.svg')
mimetypes.add_type('image/webp', '.webp')
mimetypes.add_type('image/x-icon', '.ico')
mimetypes.add_type('image/jpeg', '.jpg')
mimetypes.add_type('image/jpeg', '.jpeg')
mimetypes.add_type('image/png', '.png')
mimetypes.add_type('font/woff2', '.woff2')
mimetypes.add_type('font/woff', '.woff')
mimetypes.add_type('video/mp4', '.mp4')
mimetypes.add_type('audio/mpeg', '.mp3')

class KolkataRetroHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def log_message(self, format, *args):
        # Suppress logging to prevent console I/O blocking and reverse DNS lookups
        pass

    def handle_one_request(self):
        try:
            super().handle_one_request()
        except (ConnectionResetError, BrokenPipeError, ConnectionAbortedError, TimeoutError):
            pass

    def end_headers(self):
        self.send_header('Accept-Ranges', 'bytes')
        self.send_header('Cache-Control', 'no-cache, must-revalidate')
        self.send_header('Access-Control-Allow-Origin', '*')
        super().end_headers()

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        path_only = parsed.path

        # Handle Range requests for video/audio streaming
        range_header = self.headers.get('Range')
        local_path = os.path.normpath(os.path.join(DIRECTORY, path_only.lstrip('/')))

        if range_header and os.path.isfile(local_path) and any(local_path.endswith(ext) for ext in ['.mp4', '.mp3']):
            return self.send_range_response(local_path, range_header)

        # SPA fallback
        if not os.path.exists(local_path) and not os.path.splitext(path_only)[1]:
            self.path = '/index.html'
            return super().do_GET()

        return super().do_GET()

    def send_range_response(self, filepath, range_header):
        try:
            file_size = os.path.getsize(filepath)
            ranges = range_header.replace('bytes=', '').split('-')
            start = int(ranges[0]) if ranges[0] else 0
            end = int(ranges[1]) if len(ranges) > 1 and ranges[1] else file_size - 1
            if end >= file_size:
                end = file_size - 1
            content_length = end - start + 1

            self.send_response(206)
            self.send_header('Content-Type', mimetypes.guess_type(filepath)[0] or 'application/octet-stream')
            self.send_header('Content-Range', f'bytes {start}-{end}/{file_size}')
            self.send_header('Content-Length', str(content_length))
            self.end_headers()

            with open(filepath, 'rb') as f:
                f.seek(start)
                bytes_to_send = content_length
                while bytes_to_send > 0:
                    chunk = f.read(min(bytes_to_send, 65536))
                    if not chunk:
                        break
                    self.wfile.write(chunk)
                    bytes_to_send -= len(chunk)
        except Exception:
            pass

def open_browser():
    time.sleep(1)
    webbrowser.open(f'http://localhost:{PORT}')

class ThreadingTCPServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    daemon_threads = True
    allow_reuse_address = True

if __name__ == '__main__':
    with ThreadingTCPServer(("", PORT), KolkataRetroHandler) as httpd:
        print(f"==================================================")
        print(f" Kolkata, Forever in Tune")
        print(f" Server running at: http://localhost:{PORT}")
        print(f" Press Ctrl+C to stop.")
        print(f"==================================================")
        if '--no-open' not in sys.argv:
            threading.Thread(target=open_browser, daemon=True).start()
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nShutting down server.")
