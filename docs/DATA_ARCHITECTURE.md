# Data architecture

## Design goal

Accept messy historical exports and future live connections without losing provenance or counting synced copies twice.

```text
data/raw/<source>/
  immutable exports and API snapshots
          ↓ validate + inventory
data/processed/<source>/
  source-shaped normalized records
          ↓ deduplicate + map
data/canonical/
  sessions, intervals, daily recovery, benchmarks, provenance
          ↓
plans · reviews · race dossiers · dashboard snapshots
```

## Raw layer

Store the exact uploaded/exported file. Record its filename, hash, source, export time, covered dates, and import status in `data/source-registry.json`. Do not clean or convert it in place.

Examples:

- Apple Health `export.xml`
- Google Takeout archives
- Polar Flow CSV/TCX/FIT/GPX exports
- Strava bulk export or read-only API snapshots
- Samsung Health export or Health Connect extract
- Garmin/COROS FIT files
- manually entered session notes

## Processed layer

Parse each source separately. Normalize timestamps to ISO 8601 while retaining source timezone/offset. Convert output metrics to SI/metric while retaining `original_value` and `original_unit`. Add validation warnings for impossible or suspicious values rather than deleting them.

## Canonical layer

Canonical entities:

- `session`: one training occurrence
- `interval`: work/recovery/lap segment
- `daily_recovery`: sleep, resting HR, HRV, energy, soreness, stress, motivation
- `benchmark`: timed sprint, flying sprint, lap, cycling test, strength test
- `event`: race format/course/conditions
- `provenance`: source record and transformation trail

Minimum canonical fields:

```json
{
  "id": "stable-local-id",
  "start_time": "ISO-8601",
  "sport": "inline_speed_skating",
  "session_type": "acceleration|speed|speed_endurance|technique|aerobic|strength|other",
  "duration_s": null,
  "distance_m": null,
  "rpe_0_10": null,
  "sources": [{"source":"polar_flow","source_id":"...","role":"exercise_hr"}],
  "quality_flags": [],
  "confidence": "high|medium|low"
}
```

## Deduplication

The same workout may appear in a watch app, Polar Flow, Strava, Apple Health, Samsung Health, and Google Fit. Candidate duplicates share overlapping time and similar duration/distance. Merge only after recording all source IDs. Select fields by `docs/DATA_SOURCE_POLICY.md`; never add duplicate distances or duration.

## Versioning

Every transformation writes a version and date. When mappings change, regenerate processed/canonical files from raw data; do not rewrite raw data. Preserve previous dated snapshots when a change affects published reports.

## Why no database yet

File-based JSON/CSV is easier to audit while schemas and sources are changing. Add a database only after the import and canonical contracts stabilize or volume/performance requires it.
