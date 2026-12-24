# Velozenith — Athlete OS

A local-first workspace for training, study, recovery and athlete performance. This public source snapshot is an **alpha**: integrations and measured analytics are still in development. Original project material is licensed under [MIT](LICENSE); see [third-party notices](THIRD_PARTY_NOTICES.md) for separately licensed material.

## Get the source

Clone the repository or download [the current source ZIP](https://github.com/ssjanitperformance9895-ux/velozenith-athlete-os-public/archive/refs/heads/main.zip) and extract it. All source files are available to browse in this repository.

```sh
git clone https://github.com/ssjanitperformance9895-ux/velozenith-athlete-os-public.git
cd velozenith-athlete-os-public
```

Run the following commands from the cloned or extracted folder.

## Open the app

On macOS, double-click `Start.command`. Leave its Terminal window running. If macOS does not open it, ask Codex to start the app; do not change system security settings.

Or run, with Python 3.10 or later:

```sh
python3 app/server.py
```

Open <http://127.0.0.1:8787>. No package installation, API key or external service is required. Stop with Control-C. The app needs this local server; opening `app/index.html` directly will not save records.

## What works

- Material 3 Expressive-inspired dashboard with a weekly session log, desktop navigation rail and mobile bottom navigation; Light, Dark and device theme remembered in the browser.
- Searchable local context, historical evidence and separate corrections.
- Persistent completed-session, plan, recovery, study, review, race and context records.
- Type, sport and text filtering. Plans never count as completed sessions. Blank fitness values remain unknown.
- JSON record export. SQLite storage in `private/app/athlete.sqlite3` with self-report provenance and retry deduplication.
- Source preparation and Codex coaching requests using the existing repository skills.
- Beginner guide and clickable project map inside the app.

## Project status and feedback

- [Public development roadmap](docs/ROADMAP.md)
- [Feedback and contribution guidance](CONTRIBUTING.md)
- [Security guidance](SECURITY.md)
- [Changelog](CHANGELOG.md)
- [MIT license](LICENSE) and [third-party notices](THIRD_PARTY_NOTICES.md)

The automated test workflow is available in [Actions](./actions/workflows/test.yml). Please use synthetic data when reporting issues.

## What comes later

Vendor export parsing, actual OAuth/API sync, reconciliation of cross-app duplicates, measured analytics, automatic AI coaching inside the app, remote phone access and scheduled email require separate implementation and validation. The app never labels an unconfigured source connected. Personal training prescriptions need current safety/schedule inputs and profile review.

Data/API access can be supplied later. See `docs/ROADMAP.md` for the original project scope and release gates.

## GitHub in plain English

The repository is the app's code folder and its history. A **commit** is a checkpoint; **push** saves code to GitHub; **pull** downloads newer code. Codex can do these for you. A private repository is visible only to permitted accounts. It does not host or run the app.

Personal context, profiles, raw exports, databases, credentials and private dashboard snapshots are ignored by Git. Keep a separate private backup of those files: a code checkout alone cannot restore your personal history. Original private reference materials and real athlete records are not included in this repository.

The Settings backup contains app records only. For a complete backup, stop the server and copy `private/`, `USER-CONTEXT.md`, your profile, `data/`, and private project/evidence documents to a trusted private backup location. To restore a database, stop the server first, preserve the current database, and restore the backed-up file at `private/app/athlete.sqlite3`.

Design guidance lives in [DESIGN.md](DESIGN.md). To validate changes to it, install the development tools with `npm ci` and run `npm run design:check`.

## Develop and verify

```sh
python3 -m unittest discover -s tests -v
```

Standard-library Python server; existing standalone dashboard design extended with modular vanilla JavaScript/CSS. Static routes are allowlisted. Loopback Host/Origin checks and a per-process write token reject cross-site writes. This is not a hardened internet server and must not be exposed or deployed publicly. Anyone with access to this local user account can read local data.

- `app/`: working application
- `.agents/skills/`: Codex workflows
- `prompts/`: original step-by-step course cards
- `docs/`: architecture, source policy, research and release roadmap
- `data/raw → processed → canonical`: future validated data pipeline
- `private/`: local app database and recovered original reference files (ignored)
- `dashboard/snapshots/`: preserved historical personal HTML snapshots (ignored)

See `AGENTS.md` before changing the project. Do not silently replace an approved athlete profile.
