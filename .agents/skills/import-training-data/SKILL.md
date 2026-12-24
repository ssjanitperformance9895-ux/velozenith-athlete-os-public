---
name: import-training-data
description: Inventory, validate, normalize, and deduplicate uploaded athlete-data exports while preserving immutable raw files and provenance. Use for FIT, TCX, GPX, CSV, JSON, XML, ZIP, or app account exports; do not use for credential setup.
---

# Import training data

Read `AGENTS.md`, `docs/DATA_ARCHITECTURE.md`, `docs/DATA_SOURCE_POLICY.md`, `docs/IMPORT_GUIDE.md`, and `data/source-registry.json`.

## Workflow

1. Identify the exact uploaded file, likely source, format, size, and archive contents using read-only inspection.
2. Report the date range, record types, units, device/source metadata, and potential sensitive fields. Do not print detailed location tracks or health samples unless needed for validation.
3. Compare against the source registry and canonical sessions. Flag possible duplicates and timezone uncertainty.
4. Propose the raw destination and mapping. Stop for approval before copying the original into `data/raw/` or writing processed/canonical files.
5. After approval, preserve the file unchanged, compute a hash, and add a registry entry.
6. Normalize source-specific records into `data/processed/<source>/` with validation warnings.
7. Propose canonical merges field-by-field using the source policy. Do not merge unresolved conflicts or convert missing values to zero.
8. Verify counts, dates, units, duplicates, HR source, and a small sample. Summarize what changed and what remains uncertain.

For schema details, read [references/import-contract.md](references/import-contract.md).
