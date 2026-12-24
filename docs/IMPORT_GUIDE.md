# Import guide — one source at a time

Start with file uploads. They are easier to audit than several live APIs at once. After each import, verify dates, activity count, units, duplicates, and HR source before continuing.

## Universal upload workflow

1. Export data from one app/device.
2. Upload the original ZIP/FIT/TCX/GPX/CSV/JSON/XML file to this Codex project.
3. Say: **“Use `$import-training-data` on the file I attached. Inventory and preview only.”**
4. Review Codex’s source, date range, record count, fields, and duplicate warning.
5. Approve copying the untouched file into `data/raw/<source>/`.
6. Approve the proposed processed/canonical mapping separately.

## Recommended order for this project

1. Polar Beat/Flow and H10 sessions
2. Strava bulk export or read-only API
3. Apple Health/Fitness historical export
4. Google Fit Takeout / Pixel Watch history
5. Samsung Health / Galaxy Watch history
6. Future Fitbit/Google Health passive data
7. Future Garmin/COROS/Suunto watch exports

This order starts with the best known exercise-HR source and uses other platforms to fill history rather than blindly treating every copy as a new workout.

## Polar Beat / Polar Flow

For an individual session, open Polar Flow on the web and use its session export options (such as FIT/TCX/CSV/GPX when available). For a larger account export, use Polar’s account data download. Keep the files untouched. Polar AccessLink OAuth can be added later if regular automatic sync becomes useful.

What you tell Codex: which sessions were recorded with the H10, which app/device recorded them, and whether the session was also synced to Strava.

## Strava

For a one-time history, request a bulk account export from Strava. For ongoing reads, follow [[prompts/01-connect-strava]] and request only `activity:read` unless you explicitly need activities marked “Only You,” which requires `activity:read_all`.

Do not paste the client secret, token, refresh token, or authorization code into chat. The local OAuth helper should capture the callback and store tokens in `.env`.

## Apple Fitness / Apple Health

On iPhone: Health → profile picture/initials → **Export All Health Data** → choose a sharing method. Upload the resulting archive. The core file is usually XML and can be large; do not open and resave it in an editor.

Tell Codex which iPhone/Apple Watch periods are relevant and whether workouts were also sent to Strava.

## Google Fit / Pixel Watch

Use Google Takeout and select Fit/health data. Upload the archive unchanged. The legacy Google Fit APIs are being retired, so this project treats Google Fit primarily as a historical import. Future Android integrations should use Health Connect or Google Health where available.

## Health Connect

Health Connect is the modern Android on-device hub. On Android 14+, find it in Settings → Security & Privacy → Privacy → Health Connect. It is not a cloud archive by itself; extraction requires an authorized Android app or an export/backup route available on the device. Do not grant write permissions when read is sufficient.

## Samsung Health / Galaxy Watch

Use Samsung Health’s account/data export where available, or a user-authorized Health Connect/Samsung Health Data SDK route later. Upload the untouched export. Note the Galaxy Watch model and date range because source metadata matters.

## Garmin

Before official developer access exists, use user-controlled FIT/TCX/GPX or account exports. Garmin Health API access is a developer program with approval/licensing considerations, so do not design the personal starter pack around guaranteed API access.

## COROS

Export individual workouts from COROS in FIT when possible because it preserves rich activity data; TCX/GPX may be useful fallbacks. Official partner API access has an application process, so file export is the reliable starting route.

## After every import

Ask Codex for:

- imported and rejected record counts
- covered date range and time zones
- suspected duplicate sessions
- HR/GPS/device sources found
- impossible-value or missing-field warnings
- changes proposed for `data/canonical/`

Do not ask it to “merge everything” until each source has passed this check.
