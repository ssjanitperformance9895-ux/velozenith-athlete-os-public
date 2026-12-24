# Import contract

Registry entries need: source ID, original filename, immutable path, SHA-256, export/import time, covered dates, format, record count, status, warnings, and transformation version.

Processed records retain source keys plus normalized time, metric values, and original units. Canonical writes retain every contributing source ID and a decision reason for selected fields.

Reject or quarantine records with impossible timestamps, non-finite numbers, negative duration/distance, implausible HR, or corrupted geometry. A warning is preferable to silent deletion.
