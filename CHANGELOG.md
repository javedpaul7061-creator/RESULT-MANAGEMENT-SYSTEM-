# Changelog

## 3.0.21 — Automatic category color apply

- Save and apply each section palette as soon as a color is selected, while keeping the manual Apply button.

## 3.0.20 — Category-wise report-card colors

- Added per-section background, text, and divider/border controls for the report card, with reset-to-theme-default support.

## 3.0.19 — Custom report-card backgrounds

- Added Light, Dark, and Custom background choices with readable contrast in preview and print.

## 3.0.18 — Two-per-page print sizing

- Prevented auto-fit from shrinking the complete half-page card; both cards now fill the A4 landscape printable height.

## 3.0.17 — Modern-theme student panel print

- Applied the no-inner-grid student-details print layout to the saved Modern Royal theme as well as Modern Studio.

## 3.0.16 — Clean student-details print panel

- Removed internal cell borders from the printed student-details table while retaining the soft outer panel and horizontal row separators.

## 3.0.15 — Print color and layout matching

- Preserve Modern Studio colors in print and force the remarks/co-scholastic grid to remain side by side on A4.
- Expand the print fit target so a report card uses the page height without clipping; do not change marks or student data.

## 3.0.14 — Fresh print assets

- Versioned the report-card stylesheet and script URLs so a reopened app loads the current preview and print renderer.
- Confirmed saved report-card theme settings are migrated to Modern Studio.

## 3.0.13 — Modern report-card redesign

- Rebuilt the default report-card preview and print theme with a cleaner modern hierarchy, tighter tables, and a dedicated student-details panel.
- Added print-specific color, spacing, and page-fit rules; removed the watermark and performance bars from this theme.
- Kept result metrics, grades, co-scholastic details, student-specific additional subjects, QR content, and signatures in a structured layout.

## 3.0.12 — PDF reference report-card design

- Added a report-card theme based on the supplied PDF. This theme was superseded by the Modern Studio redesign in 3.0.13.

## 3.0.11 — Student-wise additional subjects

- Added per-student additional subject name, maximum, and obtained marks to the student subject setup dialog.
- Added those fields to workspace and student Excel templates and smart column mapping.
- Preserved student-specific subject roles and existing additional marks during student edits and imports.

## 3.0.10 — App and print consistency

- Removed the sticky toolbar overlap so it no longer covers report cards while scrolling.
- Put the watermark behind report-card content by default and reduced its print opacity.
- Kept the modern navy header color in print and softened overly heavy print table grids.
- Added print-dialog settings for matching the on-screen color preview and migrated older cards to the safer watermark setting.

## 3.0.9 — Report-card print polish

- Darkened report-card divider lines for clear printing and preview.
- Show percentage once in the result summary instead of repeating it in the marks total.
- Removed website links from QR contents so scanners display the student result text.
- Removed the blue-gray band behind the modern result metrics.
- Improved sidebar position while scrolling below the sticky header.

## 3.0.8 — Sidebar navigation

- Replaced the horizontal section tabs with a persistent desktop sidebar.
- Added a responsive mobile drawer with keyboard escape and backdrop closing.
- Kept report-card print layout full-width when the sidebar is hidden.

## 3.0.7 — Restore and launcher reliability

- Keep deleted starter exams deleted when saved state is loaded or merged.
- Validate restored database schema and application state before replacing the live database.
- Serialize restore operations with autosaves and require an app restart after restore.
- Fix the Windows launcher’s Python version check and fallback flow.
- Add regression checks for backup validation and restore behavior.

## 3.0.6 — Stable report-card print layout

- Rebuilt the 2-per-page print sheet as a fixed A4 landscape flex layout to prevent blank pages and split footers.
- Tightened dual-card print spacing and sized footer elements for the physical half-page card.
- Matched automatic print fitting to the A4 page dimensions and kept auto-fit active when 2-per-page is selected.
- Restricted local APIs to the app's loopback host and same-origin browser requests to block cross-site state writes and backup restores.

## 3.0.5 — Print layout and average toggle

- Added an Avg % column toggle beside the report-card print controls and kept it linked to the saved design setting.
- Made report-card table grids darker for printing and kept key tables and rows together across page breaks.
- Applied print auto-fit synchronously and reset temporary sizing after the print dialog closes.
- Set the requested page orientation before opening the print dialog.
- Removed the reference to a missing print-fix script.

## 3.0.4 — QR results and print clarity

- Added student identity, full result totals, and per-subject obtained/maximum marks (including additional subjects) to the readable result QR, along with Dev Gurukul and Genesis Classes contact details.
- Corrected the QR label so it does not claim online verification; legacy default labels are migrated.
- Strengthened print-only table borders for student details, marks, co-scholastic areas, and grading scales.
- Made QR generation failures visible on the report card.

## 3.0.3 — Additional-subject analytics

- Included additional exam subjects in the subject analytics panel so their average, highest score, and pass/fail counts match the report-card data.

## 3.0.2 — Report accuracy and mark validation

- Matched report-card titles and annual table headings to the selected assessment.
- Replaced fixed theory/practical maximum labels with accurate, format-neutral headings.
- Corrected class-average labels and denominators for subject scales and two-term reports.
- Kept non-pass result statuses visible even when the optional result box is disabled.
- Expanded pre-flight checks for missing student details and marks, duplicate rolls, invalid values, and marks outside configured limits.
- Preserved out-of-range or invalid marks from manual entry and spreadsheet imports so they can be reviewed instead of silently clamped or dropped.
- Made clearing a mark in the edit form or quick grid actually clear the stored mark.
- Added quoted-field support to the offline CSV fallback so commas inside names or remarks do not shift columns.

## 3.0.1 — Reliability and recovery fixes

- Serialized browser saves, surfaced failures, retried database writes, and kept a local recovery copy.
- Prevented malformed saved state or JSON imports from silently resetting the database.
- Validated restore backups before swapping the live database; restores now replace the file atomically.
- Ensured daily photo backups are created even when the day's database backup already exists, and pruned both daily backup sets to 30 copies.
- Sorted backup lists by modification time, hardened backup download paths, and escaped backup names in the health page.
- Wrote photo files atomically and included SQLite WAL sidecars in the storage size shown by the app.
- Isolated this copy's browser recovery storage from the original project's key.

## 3.0.0 — Professional project copy

- Separated the single-page app stylesheet and JavaScript into `ui/assets/` files.
- Added a reusable, path-contained static file handler for both assets and offline vendor files.
- Added a request-size limit for saved state payloads.
- Switched database snapshots to SQLite's backup API so committed WAL data is included consistently.
- Added project, architecture, setup, and local-data documentation.
- Organized diagnostics, maintenance utilities, and the existing self-check into dedicated folders.
- Preserved the source copy, its database, photos, backups, and offline libraries in this new folder.
