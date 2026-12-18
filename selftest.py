#!/usr/bin/env python3
"""Self-test suite for Dev Gurukul Report Card Generator Pro."""

import os
import json
import shutil
import sqlite3
import sys
import tempfile
import unittest

APP_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, APP_DIR)

import app as app_module


PNG_1X1 = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="


class TestPhotoExtraction(unittest.TestCase):
    def setUp(self):
        self.temp_dir = tempfile.mkdtemp(prefix="dg_test_photos_")
        self.orig_photo_dir = app_module.PHOTO_DIR
        app_module.PHOTO_DIR = self.temp_dir

    def tearDown(self):
        app_module.PHOTO_DIR = self.orig_photo_dir
        shutil.rmtree(self.temp_dir, ignore_errors=True)

    def _data_url(self):
        return f"data:image/png;base64,{PNG_1X1}"

    def test_extract_replaces_data_url(self):
        state = {"photo": self._data_url()}
        stats = {"extracted": 0, "written": 0, "errors": 0}
        result = app_module.extract_photos_to_files(state, stats)
        self.assertEqual(stats["extracted"], 1)
        self.assertEqual(stats["written"], 1)
        self.assertEqual(stats["errors"], 0)
        self.assertTrue(result["photo"].startswith(app_module.PHOTO_REF_PREFIX))
        filename = result["photo"][len(app_module.PHOTO_REF_PREFIX):]
        self.assertTrue(os.path.exists(os.path.join(self.temp_dir, filename)))

    def test_extract_idempotent(self):
        state = {"photo": self._data_url()}
        s1 = {"extracted": 0, "written": 0, "errors": 0}
        r1 = app_module.extract_photos_to_files(state, s1)
        s2 = {"extracted": 0, "written": 0, "errors": 0}
        r2 = app_module.extract_photos_to_files(state, s2)
        self.assertEqual(s1["written"], 1)
        self.assertEqual(s2["written"], 0)
        self.assertEqual(r1["photo"], r2["photo"])

    def test_roundtrip(self):
        data_url = self._data_url()
        state = {"photo": data_url}
        extracted = app_module.extract_photos_to_files(state, {"extracted": 0, "written": 0, "errors": 0})
        stats = {"injected": 0, "missing": 0, "errors": 0}
        injected = app_module.inject_photos_from_files(extracted, stats)
        self.assertEqual(stats["injected"], 1)
        self.assertEqual(injected["photo"], data_url)

    def test_missing_photo_file(self):
        state = {"photo": f"{app_module.PHOTO_REF_PREFIX}does_not_exist.png"}
        stats = {"injected": 0, "missing": 0, "errors": 0}
        result = app_module.inject_photos_from_files(state, stats)
        self.assertEqual(stats["missing"], 1)
        self.assertEqual(result["photo"], state["photo"])

    def test_nested_structures(self):
        data_url = self._data_url()
        state = {
            "school": {"logo": data_url},
            "students": [
                {"name": "A", "photo": data_url},
                {"name": "B", "photo": data_url},
            ],
        }
        stats = {"extracted": 0, "written": 0, "errors": 0}
        result = app_module.extract_photos_to_files(state, stats)
        self.assertEqual(stats["extracted"], 3)
        self.assertEqual(stats["written"], 1)
        self.assertEqual(result["school"]["logo"], result["students"][0]["photo"])
        self.assertEqual(result["students"][0]["photo"], result["students"][1]["photo"])


class TestPathSafety(unittest.TestCase):
    def test_path_traversal_blocked(self):
        state = {"photo": f"{app_module.PHOTO_REF_PREFIX}../../../etc/passwd"}
        stats = {"injected": 0, "missing": 0, "errors": 0}
        result = app_module.inject_photos_from_files(state, stats)
        self.assertEqual(stats["errors"], 1)
        self.assertEqual(result["photo"], state["photo"])


class TestRestoreCandidateValidation(unittest.TestCase):
    def setUp(self):
        self.temp_dir = tempfile.mkdtemp(prefix="dg_test_restore_")
        self.db_path = os.path.join(self.temp_dir, "candidate.db")

    def tearDown(self):
        shutil.rmtree(self.temp_dir, ignore_errors=True)

    def _create_db(self, payload=None, table=True):
        conn = sqlite3.connect(self.db_path)
        try:
            if table:
                conn.execute(
                    "CREATE TABLE app_state "
                    "(id INTEGER PRIMARY KEY CHECK (id = 1), payload TEXT NOT NULL, updated_at TEXT NOT NULL)"
                )
                if payload is not None:
                    conn.execute(
                        "INSERT INTO app_state (id, payload, updated_at) VALUES (1, ?, '2026-12-16T00:00:00')",
                        (payload,),
                    )
            conn.commit()
        finally:
            conn.close()

    def test_valid_state_database(self):
        self._create_db('{"config": {}, "sessions": [], "exams": []}')
        self.assertTrue(app_module.validate_restore_candidate(self.db_path))

    def test_empty_initialized_database_is_valid(self):
        self._create_db()
        self.assertTrue(app_module.validate_restore_candidate(self.db_path))

    def test_invalid_saved_state_is_rejected(self):
        self._create_db("{not-json")
        with self.assertRaisesRegex(ValueError, "unreadable"):
            app_module.validate_restore_candidate(self.db_path)

    def test_wrong_saved_state_shape_is_rejected(self):
        self._create_db('{"config": [], "sessions": [], "exams": []}')
        with self.assertRaisesRegex(ValueError, "invalid application state"):
            app_module.validate_restore_candidate(self.db_path)

    def test_database_without_state_table_is_rejected(self):
        self._create_db(table=False)
        with self.assertRaisesRegex(ValueError, "state table"):
            app_module.validate_restore_candidate(self.db_path)


class TestRestoreOperation(unittest.TestCase):
    def setUp(self):
        self.temp_dir = tempfile.mkdtemp(prefix="dg_test_restore_operation_")
        self.previous = {
            "db_file": app_module.DB_FILE,
            "base_dir": app_module.BASE_DIR,
            "backup_dir": app_module.BACKUP_DIR,
            "restore_locked": app_module.RESTORE_LOCKED,
            "restore_in_progress": app_module.RESTORE_IN_PROGRESS,
        }
        app_module.BASE_DIR = self.temp_dir
        app_module.DB_FILE = os.path.join(self.temp_dir, "live.db")
        app_module.BACKUP_DIR = os.path.join(self.temp_dir, "backups")
        app_module.RESTORE_LOCKED = False
        app_module.RESTORE_IN_PROGRESS = False
        os.makedirs(app_module.BACKUP_DIR)
        self._write_database(app_module.DB_FILE, "current")

    def tearDown(self):
        app_module.DB_FILE = self.previous["db_file"]
        app_module.BASE_DIR = self.previous["base_dir"]
        app_module.BACKUP_DIR = self.previous["backup_dir"]
        app_module.RESTORE_LOCKED = self.previous["restore_locked"]
        app_module.RESTORE_IN_PROGRESS = self.previous["restore_in_progress"]
        shutil.rmtree(self.temp_dir, ignore_errors=True)

    def _write_database(self, path, marker):
        os.makedirs(os.path.dirname(path), exist_ok=True)
        payload = json.dumps({
            "config": {"marker": marker},
            "sessions": [],
            "exams": [],
        })
        conn = sqlite3.connect(path)
        try:
            conn.execute(
                "CREATE TABLE app_state "
                "(id INTEGER PRIMARY KEY CHECK (id = 1), payload TEXT NOT NULL, updated_at TEXT NOT NULL)"
            )
            conn.execute(
                "INSERT INTO app_state (id, payload, updated_at) VALUES (1, ?, '2026-12-16T00:00:00')",
                (payload,),
            )
            conn.commit()
        finally:
            conn.close()

    def test_restore_swaps_valid_database_and_locks_saves(self):
        self._write_database(os.path.join(app_module.BACKUP_DIR, "valid.db"), "restored")
        result = app_module.restore_backup("valid.db")
        self.assertTrue(result["ok"], result)
        self.assertEqual(app_module.load_state_from_db()["config"]["marker"], "restored")
        self.assertTrue(app_module.RESTORE_LOCKED)
        with self.assertRaises(app_module.RestoreInProgressError):
            app_module.save_state_to_db({"config": {}, "sessions": [], "exams": []})

    def test_invalid_backup_leaves_live_database_unchanged(self):
        bad_path = os.path.join(app_module.BACKUP_DIR, "invalid.db")
        conn = sqlite3.connect(bad_path)
        try:
            conn.execute(
                "CREATE TABLE app_state "
                "(id INTEGER PRIMARY KEY CHECK (id = 1), payload TEXT NOT NULL, updated_at TEXT NOT NULL)"
            )
            conn.execute(
                "INSERT INTO app_state (id, payload, updated_at) VALUES (1, '{bad-json', '2026-12-16T00:00:00')"
            )
            conn.commit()
        finally:
            conn.close()
        with self.assertLogs(app_module.log, level="ERROR"):
            result = app_module.restore_backup("invalid.db")
        self.assertFalse(result["ok"])
        self.assertEqual(app_module.load_state_from_db()["config"]["marker"], "current")
        self.assertFalse(app_module.RESTORE_LOCKED)



if __name__ == "__main__":
    print("=" * 60)
    print("  Dev Gurukul — Self-test Suite")
    print("=" * 60)
    unittest.main(verbosity=2)