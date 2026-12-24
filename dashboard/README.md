# Dashboard

`dashboard-template.html` is a standalone, offline template. Its layout and rendering code are fixed; `$update-dashboard` copies it into `snapshots/` and replaces only the `DATA` object with verified data.

The dashboard is a dated coaching snapshot, not a live medical system. It shows source/confidence labels and renders missing values as unavailable.

## Current source hub

Open `snapshots/2026-09-12-dashboard.html` by double-clicking it. The file includes its own styles, icons and script and needs no internet connection or installation. The related context Markdown links work when the project folder structure is retained.

This separate snapshot follows the user's Material 3 Expressive / Nothing-inspired design request; the original template remains intact. It includes Overview, Sources, Activities and Context views. Add data opens a source-specific request to paste into Codex. It does not upload, authenticate, parse exports, or create fake activity records.

All six named historical source groups await exports. Real activity rendering and normalization must be added once the first export is inspected and its mapping approved. `DATA.sessions` is currently empty; sport filters currently change only the truthful empty state.

Design reference and research are in `design/`. Verification and known limitations are in `design/VALIDATION_2026-09-12.md`.
