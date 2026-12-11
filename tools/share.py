"""Раздача скриншотов по локальной сети (Wi-Fi) — чтобы скачать их с телефона.

Запуск:
    python tools/share.py            # порт 8077, папка docs/
    python tools/share.py --port 9000

В консоли печатается адрес вида http://192.168.1.10:8077 — его нужно открыть
на телефоне, подключённом к той же Wi-Fi сети.

Что умеет:
  • список файлов с превью, размерами и кнопкой «Скачать»;
  • /all.zip — один архив со всеми скриншотами (удобно на телефоне);
  • отдаёт только файлы из папки docs/ (никакого доступа наружу).
"""

from __future__ import annotations

import argparse
import io
import mimetypes
import socket
import urllib.parse
import zipfile
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

BASE = Path(__file__).resolve().parent.parent
PUBLIC = BASE / "docs"
PAGE = """<!doctype html>
<html lang="ru"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>AcademIQ — скриншоты</title>
<style>
  :root { color-scheme: light; }
  * { box-sizing: border-box; }
  body { margin: 0; padding: 18px 14px 40px; background: #f5f6fa; color: #151822;
         font: 15px/1.45 -apple-system, "Segoe UI", Roboto, Arial, sans-serif; }
  h1 { font-size: 19px; margin: 0 0 4px; }
  p.sub { color: #6c7484; font-size: 13px; margin: 0 0 16px; }
  .zip { display: block; text-align: center; background: #4f46e5; color: #fff;
         text-decoration: none; font-weight: 650; padding: 13px; border-radius: 12px;
         margin-bottom: 18px; }
  .zip:active { background: #4338ca; }
  h2 { font-size: 11px; letter-spacing: .05em; text-transform: uppercase;
       color: #6c7484; margin: 22px 0 10px; }
  .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
  .card { background: #fff; border: 1px solid #e5e8f0; border-radius: 12px;
          overflow: hidden; display: flex; flex-direction: column; }
  .card img { width: 100%; aspect-ratio: 16 / 10; object-fit: cover; object-position: top;
              background: #eef0f6; display: block; }
  .card .meta { padding: 9px 10px 10px; }
  .card .name { font-size: 12.5px; font-weight: 600; word-break: break-word; }
  .card .size { font-size: 11.5px; color: #6c7484; margin-top: 2px; }
  .card a { display: block; margin-top: 8px; text-align: center; text-decoration: none;
            font-size: 12.5px; font-weight: 650; color: #4f46e5; background: #eef0ff;
            border: 1px solid #dfe2ff; border-radius: 8px; padding: 8px; }
  @media (min-width: 720px) { .grid { grid-template-columns: repeat(3, 1fr); } }
</style></head><body>
<h1>AcademIQ — скриншоты</h1>
<p class="sub">__COUNT__ файлов · всего __TOTAL__</p>
<a class="zip" href="/all.zip">⤓ Скачать всё одним архивом (__TOTAL__)</a>
__BODY__
</body></html>
"""


def human(size: int) -> str:
    if size > 1024 * 1024:
        return f"{size / 1024 / 1024:.1f} МБ"
    return f"{max(1, round(size / 1024))} КБ"


def collect() -> list[Path]:
    files = [p for p in PUBLIC.rglob("*.png") if p.is_file()]
    return sorted(files, key=lambda p: str(p.relative_to(PUBLIC)))


def build_page(files: list[Path]) -> bytes:
    total = sum(f.stat().st_size for f in files)
    groups: dict[str, list[Path]] = {}
    for path in files:
        folder = path.parent.relative_to(PUBLIC).as_posix()
        groups.setdefault("" if folder == "." else folder, []).append(path)

    parts: list[str] = []
    for folder, items in groups.items():
        parts.append(f"<h2>{folder or 'общие'}</h2><div class='grid'>")
        for path in items:
            rel = path.relative_to(PUBLIC).as_posix()
            quote = urllib.parse.quote(rel)
            parts.append(
                f"<div class='card'>"
                f"<a href='/{quote}'><img loading='lazy' src='/{quote}' alt=''></a>"
                f"<div class='meta'><div class='name'>{path.name}</div>"
                f"<div class='size'>{human(path.stat().st_size)}</div>"
                f"<a href='/{quote}?download=1'>Скачать</a></div></div>"
            )
        parts.append("</div>")

    html = (
        PAGE.replace("__BODY__", "".join(parts))
        .replace("__COUNT__", str(len(files)))
        .replace("__TOTAL__", human(total))
    )
    return html.encode("utf-8")


def build_zip(files: list[Path]) -> bytes:
    buffer = io.BytesIO()
    with zipfile.ZipFile(buffer, "w", zipfile.ZIP_DEFLATED) as archive:
        for path in files:
            archive.write(path, path.relative_to(PUBLIC).as_posix())
    return buffer.getvalue()


class Handler(BaseHTTPRequestHandler):
    server_version = "AcademIQShare/1.0"

    def log_message(self, fmt: str, *args) -> None:  # тише в консоли
        print(f"  {self.address_string()} {fmt % args}")

    def send_bytes(self, body: bytes, content_type: str, extra: dict | None = None) -> None:
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        for key, value in (extra or {}).items():
            self.send_header(key, value)
        self.end_headers()
        if not getattr(self, "head_only", False):
            self.wfile.write(body)

    def do_HEAD(self) -> None:
        self.head_only = True
        self.do_GET()

    def do_GET(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        route = urllib.parse.unquote(parsed.path)

        if route in ("/", "/index.html"):
            files = collect()
            if not files:
                self.send_error(404, "no files")
                return
            self.send_bytes(build_page(files), "text/html; charset=utf-8")
            return

        if route == "/all.zip":
            files = collect()
            self.send_bytes(
                build_zip(files),
                "application/zip",
                {"Content-Disposition": 'attachment; filename="academiq-screenshots.zip"'},
            )
            return

        target = (PUBLIC / route.lstrip("/")).resolve()
        if not str(target).startswith(str(PUBLIC)) or not target.is_file():
            self.send_error(404, "not found")
            return

        content_type = mimetypes.guess_type(target.name)[0] or "application/octet-stream"
        extra = {}
        if "download=1" in parsed.query:
            extra["Content-Disposition"] = f'attachment; filename="{target.name}"'
        self.send_bytes(target.read_bytes(), content_type, extra)


def lan_ip() -> str:
    sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        sock.connect(("8.8.8.8", 80))  # маршрут не нужен, только выбор интерфейса
        return sock.getsockname()[0]
    except OSError:
        return "127.0.0.1"
    finally:
        sock.close()


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--port", type=int, default=8077)
    args = parser.parse_args()

    server = ThreadingHTTPServer(("0.0.0.0", args.port), Handler)
    files = collect()
    print(f"Файлов: {len(files)}")
    print(f"Компьютер:  http://127.0.0.1:{args.port}")
    print(f"Телефон:    http://{lan_ip()}:{args.port}   (та же Wi-Fi сеть)")
    print("Остановить: Ctrl+C")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nостановлено")


if __name__ == "__main__":
    main()
