# Dev Gurukul Report Card Generator

An offline, single-computer report card and student records application for Dev Gurukul, Ambala.

## Quick start

1. Install Python 3.9 or newer on Windows. No third-party Python packages are required.
2. Double-click `run_app.bat`.
3. Keep the console window open while using the app. The browser opens at `http://127.0.0.1:8765/`.

If port 8765 is already in use, close the other app instance or start this copy from PowerShell with `python app.py --port 8766`.

## What is included

- Student master records and exam/report card management
- Spreadsheet import/export with student-specific additional subject names and marks, QR codes, print layouts, and offline bundled libraries
- Local SQLite storage with daily database and photo backups
- Serialized autosaves with visible failure warnings and a browser recovery copy if SQLite is temporarily unavailable
- Health dashboard at `http://127.0.0.1:8765/health`
- Local-only HTTP server bound to `127.0.0.1`

## Student-specific additional subjects

- In **Students & Marks**, click **➕ Addl** beside a student or open the student form. Enter that student's subject name, maximum marks, and obtained marks.
- If the subject already exists in the exam subject list, use **➕ Additional** for that student instead of entering the same subject again.
- The marks template includes `Addl_Subj_Name`, `Addl_Subj_Max`, and `Addl_Subj_Obt` columns for each student. Additional marks join the total only when **Add Addl. Marks to Total** is enabled.

## Printing report cards

- The default **Modern Studio** theme uses a clean navy and teal report-card layout designed for screen preview and A4 printing. Choose another theme from **Card Theme** whenever needed.
- Use **Avg % Column** in the report-card toolbar to show or hide the subject and class average column. This is also saved with the design settings.
- The 2-per-page layout is sized for A4 landscape. If the browser print preview does not switch orientation automatically, select **A4** and **Landscape** in the print dialog.
- In the print dialog, choose **Color**, turn **Background graphics** on, set paper to **A4**, and use **Margins: None**. Choose **Landscape** for the 2-per-page layout.
- Keep scale at the browser default and use the app's print preview to check the student details, marks, table borders, QR code, and footer before printing a full class.

## Project layout

```text
app.py                         Local HTTP server and application entry point
ui/index.html                  Page structure
ui/assets/css/app.css          Application styles
ui/assets/js/app.js            Application behavior
ui/vendor/                     Offline browser libraries and fonts
tools/                         Database diagnostics and asset maintenance
tests/                         Existing focused self-checks
docs/                          Setup and architecture notes
dev_gurukul_report_cards.db    Local application data
photos/                        Photos referenced by saved records
backups/                       Automatic and manual recovery snapshots
logs/                          Rotating application logs
```

More detail is in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Maintenance commands

Run these from the project root with Python:

- `python tools/check_db.py` — inspect the local database schema.
- `python tools/check_state.py` — show saved state sections and record counts.
- `python tests/selftest.py` — run the existing photo storage and path checks.
- `python tools/make_offline.py` — refresh bundled browser assets (requires internet access).

## Data and backups

This professional copy includes the database, photos, and backups present in the source folder at the time it was copied. It now runs from its own directory and writes future records and backups there; it does not share the source folder's database. Keep the new and original folders separate when using both copies.

The app creates rolling daily database backups and photo snapshots in `backups/`. You can also create, download, and restore database backups from the health dashboard. Export a separate copy of important records before restoring an older backup.

## Development notes

- Python runtime: 3.9+
- Python dependencies: standard library only
- Browser libraries are bundled under `ui/vendor/` so day-to-day operation does not require internet access.
- The built-in server listens on loopback only. It is intended for use on the same PC.
- `tests/selftest.py` contains focused checks for photo storage and path handling.
