import argparse
import os
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


ROOT = Path(__file__).resolve().parent


class AppHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


def main():
    parser = argparse.ArgumentParser(description="เปิดเว็บ IT Compass")
    parser.add_argument("--host", default="0.0.0.0", help="Host ที่ใช้เปิดเซิร์ฟเวอร์")
    parser.add_argument(
        "--port",
        type=int,
        default=int(os.environ.get("PORT", "4173")),
        help="พอร์ตที่ใช้เปิดเว็บ (ค่าเริ่มต้น 4173)",
    )
    args = parser.parse_args()

    handler = partial(AppHandler, directory=str(ROOT))
    server = ThreadingHTTPServer((args.host, args.port), handler)

    print(f"IT Compass เปิดอยู่ที่ http://localhost:{args.port}")
    print("กด Ctrl+C เพื่อหยุดเซิร์ฟเวอร์")

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nหยุดเซิร์ฟเวอร์แล้ว")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
