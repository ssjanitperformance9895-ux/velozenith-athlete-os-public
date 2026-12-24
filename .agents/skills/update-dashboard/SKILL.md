---
name: update-dashboard
description: Build or refresh a standalone Athlete OS dashboard snapshot from verified profile, plan, review, event, recovery, and canonical data while preserving source labels and missing values. Use for dashboard requests; never embed secrets or raw location tracks.
---

# Update dashboard

Read `dashboard/README.md`, `dashboard/dashboard-template.html`, the profile, project state, approved plan/review, and canonical summaries.

1. Ask what the athlete wants to see and the preferred visual style if not already recorded.
2. Inventory available metrics and show which are verified, missing, or stale.
3. Copy the template to `dashboard/snapshots/YYYY-MM-DD-dashboard.html` and replace only the `DATA` object.
4. Keep metric units, source labels, confidence, and last-updated timestamps. Missing stays `null`.
5. Open the snapshot in a browser, capture/inspect it, and refine readability and mobile layout.
6. Show the file and explain how to double-click it. It must work offline with no CDN.

Never include secrets, exact home/school locations, raw GPS tracks, or personal identifiers in a shareable dashboard.
