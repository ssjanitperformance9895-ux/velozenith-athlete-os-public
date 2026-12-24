# Day 7 — Build my dashboard

## What you need to do

Choose what would make you open the dashboard: event countdown, this week, sprint/lap trends, training time, exercise HR, cycling, strength, recovery trend, data quality, or coach insights. Then choose a visual style.

## Prompt for Codex

> Use `$update-dashboard` and walk me through one checkpoint at a time.
>
> 1. Ask what I want to see and suggest a default: event countdown, today/this week, skating session mix, sprint/lap trend, training time, recovery context, data quality, and source labels. Wait.
> 2. Ask for visual style/colors. Wait.
> 3. Inventory real data and show which requested metrics are verified, missing, stale, or duplicated. Wait before building.
> 4. Use `dashboard/dashboard-template.html`, preserving the `DATA`-object approach and standalone offline behavior. Fill no fake numbers. Save `dashboard/snapshots/YYYY-MM-DD-dashboard.html`.
> 5. Open it in a browser, capture and inspect a screenshot at desktop and narrow/mobile widths, then refine readability. Report what changed.
> 6. Show me the file and tell me to double-click it. Wait until I confirm it opens.
> 7. Invite plain-English changes. After approval, update `athlete-os.md` if the system map changed.
>
> Never include credentials, detailed locations, or raw GPS tracks.

## Done when

The browser-tested snapshot works offline, uses metric units, and labels source/confidence.
