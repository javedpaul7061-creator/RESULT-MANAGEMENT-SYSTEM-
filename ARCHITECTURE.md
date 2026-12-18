# Architecture

## Runtime flow

`run_app.bat` changes into the project directory and selects an installed Python 3.9+ runtime. `app.py` initializes the SQLite database and local directories, checks database integrity, then starts a `ThreadingHTTPServer` bound to `127.0.0.1`. It opens the default browser unless `--no-browser` is supplied.

The interface is a static single-page application. `ui/index.html` loads the application stylesheet and script from `ui/assets/`, plus offline libraries from `ui/vendor/`. The browser talks to the local server using JSON endpoints.

## Data flow

- The browser loads and saves one application state document through `/api/state`.
- Python stores that document in the SQLite `app_state` table.
- Image data URLs are decoded to content-addressed files in `photos/`; compact photo references are persisted in SQLite and rehydrated when state is loaded.
- SQLite snapshots are made with the SQLite backup API, so committed write-ahead-log data is included consistently.
- Daily database and photo snapshots are kept for up to 30 days. Manual and pre-restore/pre-vacuum safety snapshots remain available until removed by the user.

## HTTP surface

| Route | Purpose |
| --- | --- |
| `/` | Main application |
| `/assets/...` | Application CSS and JavaScript |
| `/vendor/...` | Bundled browser libraries and fonts |
| `/health` | Human-readable database and backup dashboard |
| `/api/state` | Read or save the application state |
| `/api/health` | Machine-readable database and runtime health |
| `/api/backups` | List available database backups |
| `/api/backup/create` | Create a manual database snapshot |
| `/api/backup/download/<filename>` | Download a database snapshot |
| `/api/backup/restore/<filename>` | Restore a selected database backup |
| `/api/db/vacuum` | Compact the database after a safety snapshot |
| `/api/db-info` | Return database file and backup counts |
| `/api/logs` | Return the recent application log lines |

Static files are resolved against their configured root directory before serving. The server accepts state payloads up to 256 MiB, which leaves room for photo uploads while rejecting unbounded request bodies. Invalid database state is reported without replacing it with a default state. Restore candidates are integrity-checked before the live database is swapped.

## Operating boundaries

This is a local desktop application, not a multi-user web service. It binds only to loopback and stores data in its project directory. For reliable backups, close the app before copying the whole folder to another drive. The built-in database backup action can be used while the app is running.
