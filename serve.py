#!/usr/bin/env python3
"""Local preview: lazy JSON, gzip text, fresh code, no external dependencies."""
import argparse
import gzip
import io
import os
from functools import partial
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

class Preview(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.send_header('Referrer-Policy', 'strict-origin-when-cross-origin')
        self.send_header('X-Frame-Options', 'SAMEORIGIN')
        self.send_header('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')
        self.send_header('Cache-Control', 'no-cache' if Path(self.path.split('?')[0]).suffix not in {'.jpg','.jpeg','.png','.webp','.ttf'} else 'public, max-age=86400')
        super().end_headers()

    def send_head(self):
        path = Path(self.translate_path(self.path))
        if path.is_dir():
            path = path / 'index.html'
        accepts_gzip = any(token.strip().split(';')[0] == 'gzip' and 'q=0' not in token for token in self.headers.get('Accept-Encoding', '').split(','))
        if path.is_file() and path.suffix in {'.html','.css','.js','.json','.svg'} and accepts_gzip:
            content = gzip.compress(path.read_bytes(), compresslevel=5, mtime=0)
            self.send_response(HTTPStatus.OK)
            self.send_header('Content-Type', self.guess_type(str(path)))
            self.send_header('Content-Encoding', 'gzip')
            self.send_header('Vary', 'Accept-Encoding')
            self.send_header('Content-Length', str(len(content)))
            self.end_headers()
            return io.BytesIO(content)
        return super().send_head()

if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--port', type=int, default=8765)
    args = parser.parse_args()
    root = Path(__file__).resolve().parent
    server = ThreadingHTTPServer(('127.0.0.1', args.port), partial(Preview, directory=str(root)))
    print(f'Extra SPA preview: http://127.0.0.1:{args.port}/palettes.html?v=8', flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
