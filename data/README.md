# Athlete data workspace

- `raw/`: immutable original exports, organized by source.
- `processed/`: normalized source-specific records and validation warnings.
- `canonical/`: deduplicated cross-source sessions and recovery records with provenance.
- `source-registry.json`: inventory of files/connections and import status.

Upload one export at a time, then tell Codex: **“Use `$import-training-data` on this file.”** Codex must inventory and preview the mapping before writing processed or canonical data.
