#!/usr/bin/env python3
"""
Dev Gurukul, Ambala — Report Card Generator Pro (Offline PC Edition)
"""

import argparse
import base64
import datetime
import hashlib
import html as html_module
import json
import logging
import logging.handlers
import mimetypes
import os
import re
import shutil
import sqlite3
import sys
import tempfile
import threading
import time
import urllib.parse
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
UI_FILE = os.path.join(BASE_DIR, "ui", "index.html")
VENDOR_DIR = os.path.join(BASE_DIR, "ui", "vendor")
ASSET_DIR = os.path.join(BASE_DIR, "ui", "assets")
DB_FILE = os.path.join(BASE_DIR, "dev_gurukul_report_cards.db")
PHOTO_DIR = os.path.join(BASE_DIR, "photos")
BACKUP_DIR = os.path.join(BASE_DIR, "backups")
LOG_DIR = os.path.join(BASE_DIR, "logs")
LOG_FILE = os.path.join(LOG_DIR, "app.log")
HOST = "127.0.0.1"
PORT = 8765

APP_VERSION = "3.0.29"
MAX_STATE_BYTES = 256 * 1024 * 1024
START_TIME = time.time()

PHOTO_REF_PREFIX = "__photo_ref__:"
DATA_URL_RE = re.compile(r"^data:image/([a-zA-Z0-9.+-]+);base64,(.+)$", re.DOTALL)

DB_LOCK = threading.RLock()
RESTORE_LOCKED = False
RESTORE_IN_PROGRESS = False
log = logging.getLogger("devgurukul")


class StateDataError(ValueError):
    """Raised when the saved application state cannot be safely loaded."""


class RestoreInProgressError(RuntimeError):
    """Raised when a state write overlaps or follows a database restore."""


def setup_logging():
    if log.handlers:
        return
    os.makedirs(LOG_DIR, exist_ok=True)
    log.setLevel(logging.INFO)
    fmt = logging.Formatter("%(asctime)s | %(levelname)-7s | %(message)s", datefmt="%Y-%m-%d %H:%M:%S")
    fh = logging.handlers.RotatingFileHandler(LOG_FILE, maxBytes=2_000_000, backupCount=5, encoding="utf-8")
    fh.setFormatter(fmt)
    log.addHandler(fh)
    sh = logging.StreamHandler(sys.stdout)
    sh.setFormatter(fmt)
    log.addHandler(sh)


def database_storage_bytes():
    """Return the on-disk size of the database and its SQLite sidecar files."""
    return sum(
        os.path.getsize(path)
        for path in (DB_FILE, DB_FILE + "-wal", DB_FILE + "-shm")
        if os.path.isfile(path)
    )


def init_db():
    os.makedirs(BACKUP_DIR, exist_ok=True)
    os.makedirs(PHOTO_DIR, exist_ok=True)
    os.makedirs(VENDOR_DIR, exist_ok=True)
    with DB_LOCK:
        conn = sqlite3.connect(DB_FILE)
        try:
            conn.execute("PRAGMA journal_mode=WAL;")
            conn.execute("""CREATE TABLE IF NOT EXISTS app_state (id INTEGER PRIMARY KEY CHECK (id = 1), payload TEXT NOT NULL, updated_at TEXT NOT NULL)""")
            conn.commit()
        finally:
            conn.close()


def db_health_check(full_check=False):
    pragma = "PRAGMA integrity_check" if full_check else "PRAGMA quick_check"
    result = {"exists": os.path.exists(DB_FILE), "size_bytes": database_storage_bytes(), "integrity": "unknown", "wal_mode": "unknown", "state_present": False, "error": None}
    if not result["exists"]:
        result["integrity"] = "missing"
        return result
    conn = None
    try:
        conn = sqlite3.connect(DB_FILE, timeout=5)
        cur = conn.execute(pragma).fetchone()
        result["integrity"] = "ok" if cur and str(cur[0]).lower() == "ok" else f"fail: {cur[0] if cur else 'no result'}"
        wal = conn.execute("PRAGMA journal_mode").fetchone()
        result["wal_mode"] = wal[0] if wal else "unknown"
        row = conn.execute("SELECT COUNT(*) FROM app_state").fetchone()
        result["state_present"] = bool(row and row[0] > 0)
    except Exception as exc:
        result["integrity"] = "error"
        result["error"] = str(exc)
        log.exception("DB health check failed: %s", exc)
    finally:
        if conn is not None:
            conn.close()
    return result


def extract_photos_to_files(obj, stats=None):
    if stats is None:
        stats = {"extracted": 0, "written": 0, "errors": 0}
    if isinstance(obj, dict):
        return {k: extract_photos_to_files(v, stats) for k, v in obj.items()}
    if isinstance(obj, list):
        return [extract_photos_to_files(v, stats) for v in obj]
    if isinstance(obj, str):
        m = DATA_URL_RE.match(obj)
        if not m:
            return obj
        ext = m.group(1).lower()
        if ext == "jpeg":
            ext = "jpg"
        b64_data = m.group(2)
        try:
            raw = base64.b64decode(b64_data)
        except Exception:
            stats["errors"] += 1
            return obj
        digest = hashlib.sha256(raw).hexdigest()[:16]
        filename = f"{digest}.{ext}"
        path = os.path.join(PHOTO_DIR, filename)
        if not os.path.exists(path):
            fd = None
            temporary_path = None
            try:
                fd, temporary_path = tempfile.mkstemp(prefix=".photo-", suffix=".tmp", dir=PHOTO_DIR)
                with os.fdopen(fd, "wb") as f:
                    fd = None
                    f.write(raw)
                    f.flush()
                    os.fsync(f.fileno())
                os.replace(temporary_path, path)
                stats["written"] += 1
            except Exception as exc:
                log.exception("Could not write photo %s: %s", filename, exc)
                stats["errors"] += 1
                return obj
            finally:
                if fd is not None:
                    try:
                        os.close(fd)
                    except OSError:
                        pass
                if temporary_path and os.path.exists(temporary_path):
                    try:
                        os.remove(temporary_path)
                    except OSError:
                        pass
        stats["extracted"] += 1
        return f"{PHOTO_REF_PREFIX}{filename}"
    return obj


def inject_photos_from_files(obj, stats=None):
    if stats is None:
        stats = {"injected": 0, "missing": 0, "errors": 0}
    if isinstance(obj, dict):
        return {k: inject_photos_from_files(v, stats) for k, v in obj.items()}
    if isinstance(obj, list):
        return [inject_photos_from_files(v, stats) for v in obj]
    if isinstance(obj, str) and obj.startswith(PHOTO_REF_PREFIX):
        filename = obj[len(PHOTO_REF_PREFIX):]
        if (
            not filename
            or os.path.basename(filename) != filename
            or "/" in filename
            or "\\" in filename
            or ".." in filename
        ):
            stats["errors"] += 1
            return obj
        photos_root = os.path.realpath(PHOTO_DIR)
        path = os.path.realpath(os.path.join(photos_root, filename))
        try:
            inside_photo_root = os.path.commonpath((photos_root, path)) == photos_root
        except ValueError:
            inside_photo_root = False
        if not inside_photo_root:
            stats["errors"] += 1
            return obj
        if not os.path.isfile(path):
            stats["missing"] += 1
            log.warning("Photo file missing: %s", filename)
            return obj
        try:
            with open(path, "rb") as f:
                raw = f.read()
        except Exception as exc:
            stats["errors"] += 1
            log.exception("Could not read photo %s: %s", filename, exc)
            return obj
        ext = filename.rsplit(".", 1)[-1].lower()
        if ext == "jpg":
            ext = "jpeg"
        b64 = base64.b64encode(raw).decode("ascii")
        stats["injected"] += 1
        return f"data:image/{ext};base64,{b64}"
    return obj


def get_photo_stats():
    count = 0
    total_bytes = 0
    if os.path.exists(PHOTO_DIR):
        for name in os.listdir(PHOTO_DIR):
            p = os.path.join(PHOTO_DIR, name)
            if os.path.isfile(p):
                count += 1
                total_bytes += os.path.getsize(p)
    return {"count": count, "total_bytes": total_bytes}


def get_vendor_stats():
    count = 0
    total_bytes = 0
    if os.path.exists(VENDOR_DIR):
        for root, _, files in os.walk(VENDOR_DIR):
            for name in files:
                p = os.path.join(root, name)
                count += 1
                total_bytes += os.path.getsize(p)
    return {"count": count, "total_bytes": total_bytes}


def list_backups():
    if not os.path.exists(BACKUP_DIR):
        return []
    result = []
    for f in sorted(os.listdir(BACKUP_DIR), reverse=True):
        if f.endswith(".db"):
            p = os.path.join(BACKUP_DIR, f)
            try:
                result.append({
                    "name": f,
                    "size": os.path.getsize(p),
                    "mtime": datetime.datetime.fromtimestamp(os.path.getmtime(p)).isoformat(timespec="seconds"),
                })
            except OSError:
                pass
    result.sort(key=lambda backup: backup["mtime"], reverse=True)
    return result


def create_database_snapshot(destination):
    """Create a consistent SQLite snapshot, including committed WAL data."""
    if not os.path.exists(DB_FILE):
        raise FileNotFoundError("Database file not found")
    destination = os.path.abspath(destination)
    destination_dir = os.path.dirname(destination)
    os.makedirs(destination_dir, exist_ok=True)
    fd, temporary_path = tempfile.mkstemp(prefix=".snapshot-", suffix=".tmp", dir=destination_dir)
    os.close(fd)
    with DB_LOCK:
        try:
            source = sqlite3.connect(DB_FILE, timeout=30)
            try:
                target = sqlite3.connect(temporary_path, timeout=30)
                try:
                    source.backup(target)
                finally:
                    target.close()
            finally:
                source.close()
            os.replace(temporary_path, destination)
        except Exception:
            try:
                os.remove(temporary_path)
            except OSError:
                pass
            raise


def tail_log(max_lines=30):
    if not os.path.exists(LOG_FILE):
        return []
    try:
        with open(LOG_FILE, "r", encoding="utf-8", errors="replace") as f:
            lines = f.readlines()
        return lines[-max_lines:]
    except Exception:
        return []


def ensure_daily_backup():
    try:
        if not os.path.exists(DB_FILE):
            return
        today = datetime.date.today().isoformat()
        backup_path = os.path.join(BACKUP_DIR, f"auto_backup_{today}.db")
        if not os.path.exists(backup_path):
            create_database_snapshot(backup_path)
            log.info("Daily DB backup created: %s", backup_path)
        photos_backup = os.path.join(BACKUP_DIR, f"photos_{today}")
        if os.path.isdir(PHOTO_DIR) and not os.path.exists(photos_backup):
            temporary_photos = tempfile.mkdtemp(prefix=".photos-", dir=BACKUP_DIR)
            try:
                shutil.copytree(PHOTO_DIR, temporary_photos, dirs_exist_ok=True)
                os.replace(temporary_photos, photos_backup)
                log.info("Daily photos backup created: %s", photos_backup)
            finally:
                if os.path.exists(temporary_photos):
                    shutil.rmtree(temporary_photos, ignore_errors=True)
        db_backups = sorted(
            f for f in os.listdir(BACKUP_DIR)
            if f.startswith("auto_backup_") and f.endswith(".db")
        )
        for old in db_backups[:-30]:
            try:
                os.remove(os.path.join(BACKUP_DIR, old))
            except OSError as exc:
                log.warning("Could not prune old database backup %s: %s", old, exc)
        photo_backups = sorted(
            f for f in os.listdir(BACKUP_DIR)
            if re.fullmatch(r"photos_\d{4}-\d{2}-\d{2}", f)
            and os.path.isdir(os.path.join(BACKUP_DIR, f))
        )
        for old in photo_backups[:-30]:
            try:
                shutil.rmtree(os.path.join(BACKUP_DIR, old))
            except OSError as exc:
                log.warning("Could not prune old photo backup %s: %s", old, exc)
    except Exception as exc:
        log.exception("Daily backup failed: %s", exc)


def get_db_info():
    size = database_storage_bytes()
    backups = [f for f in os.listdir(BACKUP_DIR) if f.endswith(".db")] if os.path.exists(BACKUP_DIR) else []
    return {"db_file": os.path.basename(DB_FILE), "db_bytes": size, "backup_count": len(backups)}


def vacuum_db():
    if not os.path.exists(DB_FILE):
        return {"ok": False, "error": "DB file not found"}
    ts = datetime.datetime.now().strftime("%Y%m%d_%H%M%S_%f")
    safety_path = os.path.join(BACKUP_DIR, f"pre_vacuum_{ts}.db")
    before = database_storage_bytes()
    try:
        create_database_snapshot(safety_path)
    except Exception as exc:
        return {"ok": False, "error": f"Safety backup failed: {exc}"}
    try:
        with DB_LOCK:
            conn = sqlite3.connect(DB_FILE)
            try:
                conn.execute("PRAGMA wal_checkpoint(TRUNCATE)")
                conn.execute("VACUUM")
                conn.execute("PRAGMA wal_checkpoint(TRUNCATE)")
            finally:
                conn.close()
    except Exception as exc:
        log.exception("VACUUM failed: %s", exc)
        return {"ok": False, "error": str(exc)}
    after = database_storage_bytes()
    saved = before - after
    log.info("VACUUM complete: %d -> %d bytes (saved %d bytes)", before, after, saved)
    return {"ok": True, "before_bytes": before, "after_bytes": after, "saved_bytes": saved, "safety_backup": os.path.basename(safety_path)}


def validate_restore_candidate(database_path):
    """Reject corrupt, incompatible, or unreadable database backups."""
    conn = sqlite3.connect(database_path, timeout=10)
    try:
        integrity = [str(row[0]).lower() for row in conn.execute("PRAGMA integrity_check")]
        if integrity != ["ok"]:
            raise ValueError(f"Backup failed integrity check: {integrity}")

        has_state_table = conn.execute(
            "SELECT 1 FROM sqlite_master WHERE type='table' AND name='app_state'"
        ).fetchone()
        if not has_state_table:
            raise ValueError("Backup does not contain the application state table")

        columns = {row[1] for row in conn.execute("PRAGMA table_info(app_state)")}
        if not {"id", "payload", "updated_at"}.issubset(columns):
            raise ValueError("Backup has an incompatible application state table")

        row = conn.execute("SELECT payload FROM app_state WHERE id = 1").fetchone()
    finally:
        conn.close()

    if row:
        try:
            state = json.loads(row[0])
        except (TypeError, ValueError) as exc:
            raise ValueError("Backup contains unreadable application state") from exc
        valid_state = (
            isinstance(state, dict)
            and isinstance(state.get("config"), dict)
            and isinstance(state.get("sessions"), list)
            and isinstance(state.get("exams"), list)
            and all(isinstance(session, dict) for session in state["sessions"])
            and all(isinstance(exam, dict) for exam in state["exams"])
        )
        if not valid_state:
            raise ValueError("Backup contains invalid application state")
    return True


def restore_backup(filename):
    global RESTORE_LOCKED, RESTORE_IN_PROGRESS
    if (
        not filename
        or os.path.basename(filename) != filename
        or "/" in filename
        or "\\" in filename
        or not filename.endswith(".db")
    ):
        return {"ok": False, "error": "Invalid filename"}
    backup_root = os.path.realpath(BACKUP_DIR)
    src = os.path.realpath(os.path.join(backup_root, filename))
    try:
        if os.path.commonpath((backup_root, src)) != backup_root:
            return {"ok": False, "error": "Invalid filename"}
    except ValueError:
        return {"ok": False, "error": "Invalid filename"}
    if not os.path.isfile(src):
        return {"ok": False, "error": "Backup not found"}

    fd, candidate_path = tempfile.mkstemp(prefix=".restore-", suffix=".db", dir=BASE_DIR)
    os.close(fd)
    timestamp = datetime.datetime.now().strftime("%Y%m%d_%H%M%S_%f")
    safety_path = os.path.join(BACKUP_DIR, f"pre_restore_{timestamp}.db")
    try:
        shutil.copy2(src, candidate_path)
        validate_restore_candidate(candidate_path)

        with DB_LOCK:
            if RESTORE_LOCKED:
                return {"ok": False, "error": "App was already restored. Restart the app before restoring again."}
            if RESTORE_IN_PROGRESS:
                return {"ok": False, "error": "Another database restore is already in progress."}

            RESTORE_IN_PROGRESS = True
            try:
                # RLock keeps saves out while the safety copy and atomic swap complete.
                create_database_snapshot(safety_path)
                current = sqlite3.connect(DB_FILE, timeout=30)
                try:
                    checkpoint = current.execute("PRAGMA wal_checkpoint(TRUNCATE)").fetchone()
                    if checkpoint and checkpoint[0] != 0:
                        raise RuntimeError("Database is busy; close other app instances and retry restore")
                finally:
                    current.close()

                for suffix in ("-wal", "-shm"):
                    sidecar = DB_FILE + suffix
                    if os.path.exists(sidecar):
                        os.remove(sidecar)
                os.replace(candidate_path, DB_FILE)
                RESTORE_LOCKED = True
            finally:
                RESTORE_IN_PROGRESS = False

        log.info(
            "DB restored from %s (pre-restore snapshot: %s). RESTORE_LOCKED=True — app restart required.",
            filename,
            os.path.basename(safety_path),
        )
        return {
            "ok": True,
            "restored_from": filename,
            "pre_restore_snapshot": os.path.basename(safety_path),
        }
    except Exception as exc:
        log.exception("Restore failed: %s", exc)
        return {"ok": False, "error": str(exc)}
    finally:
        if os.path.exists(candidate_path):
            try:
                os.remove(candidate_path)
            except OSError:
                log.warning("Could not remove temporary restore file: %s", candidate_path)


def load_state_from_db():
    with DB_LOCK:
        conn = sqlite3.connect(DB_FILE)
        try:
            row = conn.execute("SELECT payload FROM app_state WHERE id = 1").fetchone()
        finally:
            conn.close()
    if not row:
        log.info("No saved state yet (first run).")
        return None
    try:
        state = json.loads(row[0])
    except Exception as exc:
        log.exception("State JSON could not be parsed: %s", exc)
        raise StateDataError("Saved state is unreadable. Existing database data was not changed.") from exc
    if not isinstance(state, dict):
        raise StateDataError("Saved state has an invalid format. Existing database data was not changed.")
    stats = {"injected": 0, "missing": 0, "errors": 0}
    state = inject_photos_from_files(state, stats)
    if stats["injected"] or stats["missing"] or stats["errors"]:
        log.info("Photos injected on load: injected=%d missing=%d errors=%d", stats["injected"], stats["missing"], stats["errors"])
    return state


def save_state_to_db(payload_obj):
    stats = {"extracted": 0, "written": 0, "errors": 0}
    payload_for_db = extract_photos_to_files(payload_obj, stats)
    serialized = json.dumps(payload_for_db, ensure_ascii=False)
    now = datetime.datetime.now().isoformat(timespec="seconds")
    with DB_LOCK:
        if RESTORE_LOCKED:
            raise RestoreInProgressError("App was restored from backup. Restart before saving.")
        if RESTORE_IN_PROGRESS:
            raise RestoreInProgressError("Database restore is in progress; retry after it finishes.")
        conn = sqlite3.connect(DB_FILE)
        try:
            conn.execute("""INSERT INTO app_state (id, payload, updated_at) VALUES (1, ?, ?) ON CONFLICT(id) DO UPDATE SET payload = excluded.payload, updated_at = excluded.updated_at""", (serialized, now))
            conn.commit()
        finally:
            conn.close()
    log.info("State saved (%d bytes, updated_at=%s) photos: extracted=%d written=%d errors=%d", len(serialized), now, stats["extracted"], stats["written"], stats["errors"])
    ensure_daily_backup()


def _human_bytes(n):
    for unit in ("B", "KB", "MB", "GB"):
        if n < 1024:
            return f"{n:.1f} {unit}" if unit != "B" else f"{n} B"
        n /= 1024
    return f"{n:.1f} TB"


def _health_backup_rows(backups):
    rows = []
    for backup in backups[:20]:
        name = backup["name"]
        escaped_name = html_module.escape(name, quote=True)
        download_name = html_module.escape(urllib.parse.quote(name, safe=""), quote=True)
        restore_argument = html_module.escape(json.dumps(name), quote=True)
        rows.append(
            f'<tr><td>{escaped_name}</td><td>{_human_bytes(backup["size"])}</td>'
            f'<td>{html_module.escape(backup["mtime"])}</td>'
            f'<td><a href="/api/backup/download/{download_name}" style="color:#4f46e5;margin-right:8px">⬇ Download</a>'
            f'<button onclick="restoreBackup({restore_argument})" style="background:#dc2626;color:#fff;border:none;border-radius:6px;padding:3px 10px;font-size:11px;font-weight:700;cursor:pointer">↩ Restore</button></td></tr>'
        )
    return "".join(rows) or '<tr><td colspan="4" style="color:#94a3b8">No backups found</td></tr>'


class ReportCardHandler(BaseHTTPRequestHandler):
    def log_message(self, format, *args):
        log.info("HTTP %s - %s", self.address_string(), format % args)

    def _send_json(self, code, data):
        body = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        self.wfile.write(body)

    def _send_html(self, code, html_text):
        body = html_text.encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        self.wfile.write(body)

    def _serve_static_file(self, route_prefix, root_dir):
        """Serve a static file only when its resolved path stays under root_dir."""
        request_path = urllib.parse.urlsplit(self.path).path
        relative_path = urllib.parse.unquote(request_path[len(route_prefix):])
        root_path = os.path.realpath(root_dir)
        safe_path = os.path.realpath(os.path.join(root_path, relative_path.replace("/", os.sep)))
        try:
            inside_root = os.path.commonpath((root_path, safe_path)) == root_path
        except ValueError:
            inside_root = False
        if not inside_root or not os.path.isfile(safe_path):
            self.send_error(404, "Static file not found")
            return
        ctype, _ = mimetypes.guess_type(safe_path)
        if safe_path.endswith(".js"):
            ctype = "application/javascript; charset=utf-8"
        elif safe_path.endswith(".css"):
            ctype = "text/css; charset=utf-8"
        elif safe_path.endswith(".woff2"):
            ctype = "font/woff2"
        elif not ctype:
            ctype = "application/octet-stream"
        try:
            with open(safe_path, "rb") as f:
                content = f.read()
            self.send_response(200)
            self.send_header("Content-Type", ctype)
            self.send_header("Content-Length", str(len(content)))
            self.send_header("Cache-Control", "no-cache" if route_prefix == "/assets/" else "public, max-age=86400")
            self.send_header("X-Content-Type-Options", "nosniff")
            self.end_headers()
            self.wfile.write(content)
        except Exception as exc:
            log.exception("Static file read failed %s: %s", safe_path, exc)
            self.send_error(500, "Static file read error")

    def _serve_health_page(self):
        health = db_health_check(full_check=False)
        info = get_db_info()
        photos = get_photo_stats()
        vendor = get_vendor_stats()
        backups = list_backups()
        logs = tail_log(30)
        uptime = int(time.time() - START_TIME)
        h_ok = health["integrity"] == "ok"
        badge = '<span style="background:#dcfce7;color:#166534;padding:2px 10px;border-radius:999px;font-size:12px;font-weight:700">OK</span>' if h_ok else '<span style="background:#fee2e2;color:#991b1b;padding:2px 10px;border-radius:999px;font-size:12px;font-weight:700">FAIL</span>'
        if RESTORE_LOCKED:
            badge = '<span style="background:#fef3c7;color:#92400e;padding:2px 10px;border-radius:999px;font-size:12px;font-weight:700">RESTORED — RESTART APP</span>'
        backup_rows = _health_backup_rows(backups)
        log_text = html_module.escape("".join(logs)) or "(no log lines)"
        restore_warning = ""
        if RESTORE_LOCKED:
            restore_warning = '<div style="background:#fef3c7;border:1px solid #f59e0b;color:#92400e;padding:12px 16px;border-radius:10px;margin-bottom:14px;font-weight:600">⚠️ App was restored from backup. Please close the black console window and run run_app.bat again. Until then, saving is disabled.</div>'
        page = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="refresh" content="30">
<title>Dev Gurukul — Health</title>
<style>
body{{font-family:system-ui,-apple-system,sans-serif;background:#f1f5f9;color:#0f172a;padding:20px;max-width:900px;margin:0 auto}}
h1{{font-size:22px;margin:0 0 6px 0}}
h2{{font-size:15px;margin:0 0 10px 0;color:#334155;text-transform:uppercase;letter-spacing:0.5px}}
.card{{background:#fff;border-radius:12px;padding:18px;margin-bottom:14px;box-shadow:0 2px 8px rgba(15,23,42,0.06);border:1px solid #e2e8f0}}
.row{{display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid #f1f5f9;font-size:14px}}
.row:last-child{{border-bottom:none}}
.lbl{{color:#64748b;font-weight:600}}
table{{width:100%;border-collapse:collapse;font-size:13px}}
th,td{{padding:7px 8px;text-align:left;border-bottom:1px solid #e2e8f0}}
th{{background:#f8fafc;font-weight:700;color:#334155;font-size:11px;text-transform:uppercase}}
pre{{background:#0f172a;color:#e2e8f0;padding:12px;border-radius:8px;overflow:auto;max-height:320px;font-size:11px;line-height:1.45;margin:0}}
.btn{{background:#4f46e5;color:#fff;border:none;border-radius:8px;padding:9px 16px;font-weight:700;font-size:13px;cursor:pointer}}
.btn:hover{{background:#4338ca}}
.btn-warn{{background:#d97706}}
.btn-warn:hover{{background:#b45309}}
.muted{{color:#64748b;font-size:12px;margin-top:6px}}
</style>
</head>
<body>
<h1>🎓 Dev Gurukul — Health Dashboard</h1>
<p class="muted">Version {APP_VERSION} • Uptime {uptime//3600}h {(uptime%3600)//60}m {uptime%60}s • Auto-refresh every 30s</p>

{restore_warning}

<div class="card">
  <h2>Database {badge}</h2>
  <div class="row"><span class="lbl">File</span><span>{html_module.escape(info['db_file'])}</span></div>
  <div class="row"><span class="lbl">Size</span><span>{_human_bytes(info['db_bytes'])}</span></div>
  <div class="row"><span class="lbl">Integrity</span><span>{html_module.escape(str(health['integrity']))}</span></div>
  <div class="row"><span class="lbl">WAL mode</span><span>{html_module.escape(str(health['wal_mode']))}</span></div>
  <div class="row"><span class="lbl">State present</span><span>{'✅ Yes' if health['state_present'] else '❌ No'}</span></div>
  <p style="margin-top:14px"><button class="btn btn-warn" onclick="vacuumDb()">🗜️ Compact DB (VACUUM)</button>
  <span class="muted">Shrinks the file size. Creates safety backup first. Takes a few seconds.</span></p>
</div>

<div class="card">
  <h2>Photos &amp; Offline Assets</h2>
  <div class="row"><span class="lbl">Photo files (photos/)</span><span>{photos['count']} files • {_human_bytes(photos['total_bytes'])}</span></div>
  <div class="row"><span class="lbl">Vendor files (ui/vendor/)</span><span>{vendor['count']} files • {_human_bytes(vendor['total_bytes'])}</span></div>
</div>

<div class="card">
  <h2>Backups ({len(backups)})</h2>
  <p><button class="btn" onclick="createBackup()">📦 Create Backup Now</button></p>
  <table>
    <thead><tr><th>File</th><th>Size</th><th>Modified</th><th>Actions</th></tr></thead>
    <tbody>{backup_rows}</tbody>
  </table>
</div>

<div class="card">
  <h2>Log tail (last 30 lines)</h2>
  <pre>{log_text}</pre>
</div>

<p class="muted">Endpoints: <a href="/api/health">/api/health</a> • <a href="/api/backups">/api/backups</a> • <a href="/api/logs">/api/logs</a> • <a href="/">App</a></p>

<script>
function createBackup() {{
  if (!confirm('Create a manual backup now?')) return;
  fetch('/api/backup/create', {{method: 'POST'}})
    .then(r => r.json())
    .then(d => {{
      if (d.ok) {{ alert('✅ Backup created: ' + d.backup); location.reload(); }}
      else {{ alert('❌ Failed: ' + (d.error || 'unknown')); }}
    }})
    .catch(e => alert('❌ Network error: ' + e));
}}
function vacuumDb() {{
  if (!confirm('Compact the database file now?\\n\\nA safety backup will be created first. This can take a few seconds.')) return;
  fetch('/api/db/vacuum', {{method: 'POST'}})
    .then(r => r.json())
    .then(d => {{
      if (d.ok) {{
        alert('✅ VACUUM done!\\nBefore: ' + (d.before_bytes/1024/1024).toFixed(2) + ' MB\\nAfter: ' + (d.after_bytes/1024/1024).toFixed(2) + ' MB\\nSaved: ' + (d.saved_bytes/1024/1024).toFixed(2) + ' MB\\n\\nSafety backup: ' + d.safety_backup);
        location.reload();
      }}
      else {{ alert('❌ Failed: ' + (d.error || 'unknown')); }}
    }})
    .catch(e => alert('❌ Network error: ' + e));
}}
function restoreBackup(name) {{
  if (!confirm('⚠️ Restore DB from: ' + name + '?\\n\\nCurrent DB will be REPLACED.\\nA pre-restore snapshot will be created first.\\n\\nAfter restore, the app will require a restart.')) return;
  if (!confirm('Are you 100% sure? All current unsaved changes will be lost.')) return;
  fetch('/api/backup/restore/' + encodeURIComponent(name), {{method: 'POST'}})
    .then(r => r.json())
    .then(d => {{
      if (d.ok) {{
        alert('✅ Restored from: ' + d.restored_from + '\\nPre-restore snapshot: ' + d.pre_restore_snapshot + '\\n\\n⚠️ Now close the black console window and run run_app.bat again.');
        location.reload();
      }}
      else {{ alert('❌ Failed: ' + (d.error || 'unknown')); }}
    }})
    .catch(e => alert('❌ Network error: ' + e));
}}
</script>
</body>
</html>"""
        self._send_html(200, page)

    def _is_same_local_origin(self, require_source=False):
        """Reject DNS-rebinding hosts and cross-origin browser requests."""
        allowed_hosts = {"127.0.0.1", "localhost"}
        expected_port = int(self.server.server_port)
        try:
            host = urllib.parse.urlsplit("//" + self.headers.get("Host", ""))
            if host.hostname not in allowed_hosts or host.port != expected_port:
                return False
        except ValueError:
            return False

        fetch_site = self.headers.get("Sec-Fetch-Site", "").lower()
        if fetch_site and fetch_site not in ("same-origin", "none"):
            return False

        source = self.headers.get("Origin") or self.headers.get("Referer")
        if not source:
            return not require_source
        try:
            parsed = urllib.parse.urlsplit(source)
            port = parsed.port or (443 if parsed.scheme == "https" else 80)
            return (
                parsed.scheme == "http"
                and parsed.hostname in allowed_hosts
                and port == expected_port
            )
        except ValueError:
            return False

    def do_GET(self):
        if not self._is_same_local_origin():
            self._send_json(403, {"ok": False, "error": "Local same-origin requests only"})
            return
        if self.path in ("/", "/index.html"):
            try:
                with open(UI_FILE, "rb") as f:
                    content = f.read()
                self.send_response(200)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.send_header("Content-Length", str(len(content)))
                self.send_header("Cache-Control", "no-store")
                self.send_header("X-Content-Type-Options", "nosniff")
                self.end_headers()
                self.wfile.write(content)
            except Exception as exc:
                log.exception("Could not serve UI file %s: %s", UI_FILE, exc)
                self._send_json(500, {"ok": False, "error": str(exc)})
            return
        if self.path.startswith("/vendor/"):
            self._serve_static_file("/vendor/", VENDOR_DIR)
            return
        if self.path.startswith("/assets/"):
            self._serve_static_file("/assets/", ASSET_DIR)
            return
        if self.path == "/health":
            self._serve_health_page()
            return
        if self.path == "/api/state":
            try:
                state_obj = load_state_from_db()
                self._send_json(200, {
                    "ok": True,
                    "state": state_obj,
                    "db_info": get_db_info(),
                    "restore_locked": RESTORE_LOCKED,
                })
            except StateDataError as exc:
                log.exception("Saved state could not be loaded safely")
                self._send_json(500, {"ok": False, "error": str(exc)})
            except sqlite3.Error:
                log.exception("Database read failed for /api/state")
                self._send_json(500, {"ok": False, "error": "Database read failed; saved data was not changed."})
            return
        if self.path == "/api/db-info":
            self._send_json(200, {"ok": True, **get_db_info()})
            return
        if self.path == "/api/backups":
            self._send_json(200, {"ok": True, "backups": list_backups()})
            return
        if self.path == "/api/logs":
            self._send_json(200, {"ok": True, "lines": tail_log(100)})
            return
        if self.path.startswith("/api/backup/download/"):
            request_path = urllib.parse.urlsplit(self.path).path
            filename = urllib.parse.unquote(request_path[len("/api/backup/download/"):])
            if (
                not filename
                or filename != os.path.basename(filename)
                or re.fullmatch(r"[A-Za-z0-9._-]+\.db", filename) is None
            ):
                self._send_json(400, {"ok": False, "error": "Invalid filename"})
                return
            backup_root = os.path.realpath(BACKUP_DIR)
            path = os.path.realpath(os.path.join(backup_root, filename))
            try:
                inside_backup_root = os.path.commonpath((backup_root, path)) == backup_root
            except ValueError:
                inside_backup_root = False
            if not inside_backup_root:
                self._send_json(400, {"ok": False, "error": "Invalid filename"})
                return
            if not os.path.isfile(path):
                self._send_json(404, {"ok": False, "error": "Backup not found"})
                return
            try:
                with open(path, "rb") as f:
                    content = f.read()
                self.send_response(200)
                self.send_header("Content-Type", "application/octet-stream")
                self.send_header(
                    "Content-Disposition",
                    f"attachment; filename*=UTF-8''{urllib.parse.quote(filename, safe='')}"
                )
                self.send_header("Content-Length", str(len(content)))
                self.send_header("X-Content-Type-Options", "nosniff")
                self.end_headers()
                self.wfile.write(content)
            except Exception as exc:
                log.exception("Backup download failed: %s", exc)
                self._send_json(500, {"ok": False, "error": str(exc)})
            return
        if self.path == "/api/health":
            health = db_health_check(full_check=False)
            info = get_db_info()
            backup_files = list_backups()
            payload = {
                "ok": health["integrity"] == "ok",
                "version": APP_VERSION,
                "restore_locked": RESTORE_LOCKED,
                "uptime_seconds": int(time.time() - START_TIME),
                "db": health,
                "db_info": info,
                "photos": get_photo_stats(),
                "vendor": get_vendor_stats(),
                "backups": {"count": len(backup_files), "latest": backup_files[0]["name"] if backup_files else None},
                "logs": {"file": os.path.basename(LOG_FILE), "size_bytes": os.path.getsize(LOG_FILE) if os.path.exists(LOG_FILE) else 0},
            }
            self._send_json(200 if health["integrity"] == "ok" else 503, payload)
            return
        self.send_error(404, "Not Found")

    def do_POST(self):
        if not self._is_same_local_origin(require_source=True):
            self._send_json(403, {"ok": False, "error": "Local same-origin requests only"})
            return
        if self.path == "/api/state":
            if RESTORE_LOCKED:
                self._send_json(503, {"ok": False, "error": "App was restored from backup. Please restart the app (close black window, run run_app.bat again) before saving."})
                return
            if RESTORE_IN_PROGRESS:
                self._send_json(503, {"ok": False, "error": "Database restore is in progress; retry after it finishes."})
                return
            try:
                length = int(self.headers.get("Content-Length", "0"))
                if length < 0:
                    self._send_json(400, {"ok": False, "error": "Invalid request size"})
                    return
                if length > MAX_STATE_BYTES:
                    self._send_json(413, {"ok": False, "error": "State payload is too large"})
                    return
                raw = self.rfile.read(length)
                payload = json.loads(raw.decode("utf-8"))
                if (
                    not isinstance(payload, dict)
                    or not isinstance(payload.get("config"), dict)
                    or not isinstance(payload.get("sessions"), list)
                    or not isinstance(payload.get("exams"), list)
                ):
                    self._send_json(400, {"ok": False, "error": "Invalid application state structure"})
                    return
                save_state_to_db(payload)
                self._send_json(200, {"ok": True, **get_db_info()})
            except RestoreInProgressError as exc:
                self._send_json(503, {"ok": False, "error": str(exc)})
            except Exception as exc:
                log.exception("POST /api/state failed: %s", exc)
                self._send_json(400, {"ok": False, "error": str(exc)})
            return
        if self.path == "/api/backup/create":
            try:
                timestamp = datetime.datetime.now().strftime("%Y%m%d_%H%M%S_%f")
                manual_path = os.path.join(BACKUP_DIR, f"manual_backup_{timestamp}.db")
                create_database_snapshot(manual_path)
                log.info("Manual backup created: %s", manual_path)
                self._send_json(200, {"ok": True, "backup": os.path.basename(manual_path)})
            except Exception as exc:
                log.exception("Manual backup failed: %s", exc)
                self._send_json(500, {"ok": False, "error": str(exc)})
            return
        if self.path == "/api/db/vacuum":
            self._send_json(200, vacuum_db())
            return
        if self.path.startswith("/api/backup/restore/"):
            request_path = urllib.parse.urlsplit(self.path).path
            filename = urllib.parse.unquote(request_path[len("/api/backup/restore/"):])
            self._send_json(200, restore_backup(filename))
            return
        self.send_error(404, "Not Found")


def bind_exact_port(port):
    try:
        return ThreadingHTTPServer((HOST, port), ReportCardHandler)
    except OSError as exc:
        raise RuntimeError(
            f"Port {port} already in use. Doosra instance chal raha ho sakta hai. "
            f"Pehle use band karo, ya alag port se chalao: app.py --port {port + 1} "
            f"(details: {exc})"
        )


def main():
    parser = argparse.ArgumentParser(description="Dev Gurukul Report Card Generator Pro")
    parser.add_argument("--port", type=int, default=PORT, help=f"Port to bind (default {PORT})")
    parser.add_argument("--no-browser", action="store_true", help="Do not auto-open the browser")
    args = parser.parse_args()
    if not 1 <= args.port <= 65535:
        parser.error("--port must be between 1 and 65535")

    setup_logging()
    log.info("=" * 60)
    log.info("Dev Gurukul Report Card Generator starting... (version %s)", APP_VERSION)
    log.info("Base dir : %s", BASE_DIR)
    log.info("DB file  : %s", DB_FILE)
    log.info("Photo dir: %s", PHOTO_DIR)
    log.info("Vendor   : %s", VENDOR_DIR)
    log.info("Log file : %s", LOG_FILE)
    log.info("=" * 60)

    init_db()
    health = db_health_check(full_check=True)
    log.info("Startup DB check: integrity=%s wal=%s state_present=%s size=%d bytes",
             health["integrity"], health["wal_mode"], health["state_present"], health["size_bytes"])
    if health["integrity"] != "ok":
        log.warning("DB INTEGRITY NOT OK — details: %s", health)

    try:
        server = bind_exact_port(args.port)
    except RuntimeError as exc:
        log.error(str(exc))
        print("=" * 60)
        print("  ERROR:", exc)
        print("=" * 60)
        sys.exit(1)

    url = f"http://{HOST}:{args.port}/"
    print("=" * 60)
    print("  Dev Gurukul, Ambala — Report Card Generator Pro (PC Edition)")
    print("=" * 60)
    print(f"  App URL  : {url}")
    print(f"  Health   : {url}health")
    print(f"  Database : {DB_FILE}")
    print(f"  Photos   : {PHOTO_DIR}")
    print(f"  Backups  : {BACKUP_DIR}")
    print(f"  Logs     : {LOG_FILE}")
    print("=" * 60)
    log.info("Server listening at %s", url)

    if not args.no_browser:
        threading.Timer(0.8, lambda: webbrowser.open(url)).start()

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        log.info("Shutdown requested via KeyboardInterrupt.")
        print("\nApp safely closed.")
    except Exception as exc:
        log.exception("Server crashed: %s", exc)
        raise
    finally:
        server.server_close()
        log.info("Server stopped.")


if __name__ == "__main__":
    main()
