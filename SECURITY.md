# Security policy

Athlete OS is an alpha local-first application. Do not expose its server to the internet. It is designed to listen on loopback, not to act as an internet-facing service.

## Reporting a vulnerability

If private vulnerability reporting is available in this repository, use it to contact the maintainer. Otherwise, open a minimal issue requesting a secure reporting channel without including exploitable details. Do not post private data, credentials, raw athlete records, or secrets in public issues. Use synthetic records when reproducing a problem.

The current alpha has no guaranteed security response SLA or long-term support commitment. Report security concerns promptly and stop exposing impacted data while a fix is assessed.

See [privacy and security guidance](docs/PRIVACY_SECURITY.md) for local secret management and data-sharing boundaries.
