# Privacy and security

## Local secrets

Copy `.env.example` to `.env` and type values into the local file. Never paste or screenshot secrets in chat. `.gitignore` excludes `.env`, but still check any ZIP, backup, or Git status before sharing.

Secrets include client secrets, access tokens, refresh tokens, app passwords, OAuth authorization codes, and callback URLs containing `code=`.

## Least privilege

- Strava: default to `activity:read`; do not request write scope.
- Gmail: default to `gmail.send`; do not request mailbox read, modify, or delete scopes.
- Health platforms: ask only for the data types and historical window required.
- Automations: run with the narrowest filesystem/network permissions and test manually first.

## External actions

Reading a file is not permission to publish it. Drafting an email is not permission to send it. A scheduled email is allowed only after the user explicitly approves the recipients, content boundaries, cadence, and connection.

## Sharing and open source

The code, schemas, and empty templates can become open source later. Keep these out of any public repository:

- `.env` and credential files
- `data/raw/`, `data/processed/`, and `data/canonical/`
- `athlete-profile.md`
- personal plans, reviews, health notes, races, and dashboard snapshots
- logs, screenshots, or sample fixtures copied from real accounts

Use synthetic demo data for public examples. Add a license only after deciding how others may reuse the project.

## Coach and nutritionist access later

Create role-based views rather than giving every collaborator the full data folder. A skating coach may need technique, session, and race data; a strength coach may need gym and readiness summaries; a nutritionist may need training schedule and relevant intake context. The athlete decides access and can revoke it.

## Revocation

Document how to disconnect each integration. Revoking access prevents future requests but does not automatically delete previously imported local files; local deletion should be a separate, explicit, recoverable action.
