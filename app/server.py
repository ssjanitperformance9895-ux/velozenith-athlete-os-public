#!/usr/bin/env python3
"""Private, loopback-only Athlete OS. Python standard library; no cloud service."""
import argparse
from contextlib import contextmanager
import datetime as dt
import json
import math
import os
from pathlib import Path
import secrets
import sqlite3
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlsplit
import uuid
import webbrowser
import threading

ROOT = Path(__file__).resolve().parents[1]
KINDS = {'session', 'plan', 'recovery', 'study', 'review', 'race', 'context'}
SPORTS = {'skating', 'running', 'cycling', 'strength', 'other'}


def validate_entry(data):
    if not isinstance(data, dict):
        raise ValueError('Expected one record.')
    if data.get('kind') not in KINDS:
        raise ValueError('Choose a record type.')
    if data.get('sport') not in SPORTS:
        raise ValueError('Choose a sport.')
    try:
        date = dt.date.fromisoformat(data.get('date', ''))
    except (TypeError, ValueError):
        raise ValueError('Use a valid date in YYYY-MM-DD format.')
    def text(name, limit, required=False):
        value = data.get(name, '')
        if not isinstance(value, str) or len(value) > limit or (required and not value.strip()):
            raise ValueError(f'{name} must contain {1 if required else 0}–{limit} characters.')
        return value.strip()
    def number(name, maximum):
        value = data.get(name)
        if value is None or value == '':
            return None
        if isinstance(value, bool) or not isinstance(value, (float, int)) or not math.isfinite(value) or not 0 <= value <= maximum:
            raise ValueError(f'{name} must be between 0 and {maximum}, or blank.')
        return value
    minutes, km = number('duration_min', 1440), number('distance_km', 2000)
    if data['kind'] != 'session':
        minutes, km = None, None
    return dict(kind=data['kind'], sport=data['sport'], date=date.isoformat(),
                title=text('title', 160, True), notes=text('notes', 20000),
                duration_min=minutes, distance_km=km)


class Store:
    def __init__(self, folder):
        self.folder = Path(folder)
        self.folder.mkdir(parents=True, exist_ok=True, mode=0o700)
        self.path = self.folder / 'athlete.sqlite3'
        with self.connect() as db:
            db.execute('CREATE TABLE IF NOT EXISTS records (id TEXT PRIMARY KEY, body TEXT NOT NULL)')
        self.path.chmod(0o600)

    @contextmanager
    def connect(self):
        db = sqlite3.connect(self.path)
        try:
            with db:
                yield db
        finally:
            db.close()

    def entries(self):
        with self.connect() as db:
            rows = [json.loads(row[0]) for row in db.execute('SELECT body FROM records')]
        return sorted(rows, key=lambda r: (r['date'], r['created_at']), reverse=True)

    def add(self, data, request_id):
        if not isinstance(request_id, str):
            raise ValueError('Missing request ID.')
        try:
            uuid.UUID(request_id)
        except (ValueError, AttributeError):
            raise ValueError('Invalid request ID.')
        clean = validate_entry(data)
        with self.connect() as db:
            existing = db.execute('SELECT body FROM records WHERE id=?', (request_id,)).fetchone()
            if existing:
                previous = json.loads(existing[0])
                if any(previous[k] != clean[k] for k in clean):
                    raise ValueError('This request ID already belongs to a different record.')
                return previous
            record = dict(clean, id=request_id, created_at=dt.datetime.now(dt.timezone.utc).isoformat(),
                          provenance={'source_id':'manual', 'confidence':'self-reported', 'version':1,
                                      'units':{'duration_min':'min','distance_km':'km'}})
            db.execute('INSERT INTO records VALUES (?, ?)', (request_id, json.dumps(record)))
        return record


def make_server(root=ROOT, folder=None, port=8787):
    root = Path(root)
    store = Store(folder or root / 'private' / 'app')
    token = secrets.token_urlsafe(32)
    class Handler(BaseHTTPRequestHandler):
        def log_message(self, format, *args):
            pass  # Never log notes, private URLs, or tokens.

        def send(self, status, body, content_type='application/json; charset=utf-8'):
            if not isinstance(body, bytes):
                body = json.dumps(body, ensure_ascii=False).encode()
            self.send_response(status)
            self.send_header('Content-Type', content_type)
            self.send_header('Content-Length', str(len(body)))
            self.send_header('Cache-Control', 'no-store')
            self.send_header('X-Content-Type-Options', 'nosniff')
            self.send_header('Referrer-Policy', 'no-referrer')
            self.send_header('Content-Security-Policy', "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'")
            self.end_headers()
            self.wfile.write(body)

        def allowed(self, mutation=False):
            host = f'127.0.0.1:{self.server.server_port}'
            if self.headers.get('Host') != host:
                self.send(403, {'error':'Open the app using its 127.0.0.1 address.'})
                return False
            origin = self.headers.get('Origin')
            if origin and origin != f'http://{host}':
                self.send(403, {'error':'Cross-origin access denied.'})
                return False
            if self.headers.get('Sec-Fetch-Site') not in (None, 'none', 'same-origin'):
                self.send(403, {'error':'Cross-site access denied.'})
                return False
            if mutation and self.headers.get('X-Athlete-Token') != token:
                self.send(403, {'error':'Reload the page before saving.'})
                return False
            return True

        def do_GET(self):
            if not self.allowed():
                return
            path = urlsplit(self.path).path
            if path in ('/api/state', '/api/backup'):
                records = store.entries()
                if path == '/api/backup':
                    return self.send(200, {'schema_version':1, 'exported_at':dt.datetime.now(dt.timezone.utc).isoformat(), 'records':records})
                documents = {}
                for key, name in [('context','USER-CONTEXT.md'), ('evidence','docs/CONTEXT_RECOVERY_2026-09-11.md'), ('profile','athlete-profile.md')]:
                    file = root / name
                    documents[key] = file.read_text() if file.is_file() else None
                return self.send(200, {'schema_version':1,'token':token,'records':records,'documents':documents,
                                      'connections':[], 'profile_file_present':documents['profile'] is not None})
            files = {'/':('index.html','text/html; charset=utf-8'), '/app.js':('app.js','text/javascript; charset=utf-8'),
                     '/style.css':('style.css','text/css; charset=utf-8')}
            if path not in files:
                return self.send(404, {'error':'Not found.'})
            name, mime = files[path]
            return self.send(200, (ROOT / 'app' / name).read_bytes(), mime)

        def do_POST(self):
            if not self.allowed(mutation=True):
                return
            if urlsplit(self.path).path != '/api/records':
                return self.send(404, {'error':'Not found.'})
            try:
                if self.headers.get('Content-Type') != 'application/json':
                    raise ValueError('Expected JSON.')
                length = int(self.headers.get('Content-Length', '0'))
                if not 0 < length <= 100000:
                    raise ValueError('Record exceeds the size limit.')
                data = json.loads(self.rfile.read(length))
                if not isinstance(data, dict):
                    raise ValueError('Expected an object.')
                result = store.add(data.get('record'), data.get('request_id'))
                self.send(201, result)
            except (ValueError, TypeError, UnicodeDecodeError) as exc:
                self.send(400, {'error':str(exc)})
            except sqlite3.Error:
                self.send(500, {'error':'Could not save. Your input is still in the form; try again.'})
    server = ThreadingHTTPServer(('127.0.0.1', port), Handler)
    server.store = store
    return server


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--port', type=int, default=8787)
    parser.add_argument('--data-dir', type=Path)
    parser.add_argument('--open-browser', action='store_true')
    args = parser.parse_args()
    server = make_server(folder=args.data_dir, port=args.port)
    print(f'Velozenith is running at http://127.0.0.1:{server.server_port}', flush=True)
    print('Personal data stays on this Mac. Press Control-C to stop.', flush=True)
    if args.open_browser:
        threading.Timer(0.3, lambda: webbrowser.open(f'http://127.0.0.1:{server.server_port}')).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
