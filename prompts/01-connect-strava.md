# Day 1 — Connect Strava read-only

## What you need to do

You will create a personal Strava API app, type its credentials into the local `.env` file, and approve read-only activity access in your browser. Never paste the client secret, tokens, callback URL containing `code=`, or authorization code into chat.

## Prompt for Codex

> Read `AGENTS.md`, `docs/PRIVACY_SECURITY.md`, `docs/DATA_ARCHITECTURE.md`, and Strava’s current official authentication documentation before acting. Walk me through one checkpoint at a time and wait after each.
>
> Checkpoint 1 — Explain in plain English: Client ID identifies my local app; Client Secret proves the app is mine and must stay private; access tokens are short-lived; refresh tokens can rotate and the newest one must be saved.
>
> Checkpoint 2 — Guide me to `https://www.strava.com/settings/api`. Suggest neutral personal-use values for Application Name, Category, Club, and Website. Tell me to set **Authorization Callback Domain** to `localhost`. Do not claim the app is public or production-ready.
>
> Checkpoint 3 — Create `.env` from `.env.example` if missing and confirm `.gitignore` protects it. Tell me to open `.env` locally and type only `STRAVA_CLIENT_ID` and `STRAVA_CLIENT_SECRET`. Do not read or print their values. Stop until I say they are saved.
>
> Checkpoint 4 — Build a minimal local OAuth helper that listens on `http://localhost:8787/callback`, uses a random `state`, requests only `activity:read`, opens/shows the authorization link without printing secrets, captures the one-time code locally, verifies returned scope/state, exchanges it, and writes the current access token, rotating refresh token, expiry, and granted scope to `.env` without logging them. Never ask me to paste the callback URL/code into chat or terminal history.
>
> Checkpoint 5 — Retrieve exactly my three most recent visible activities using `GET /athlete/activities?per_page=3`. Show date, sport type, duration, and metric distance only. Do not show precise routes/coordinates. Record only connection status and granted scope in `data/source-registry.json`; never tokens.
>
> If the local helper or required runtime is unavailable, explain the exact blocker and stop. Do not weaken security or request `activity:write`. Explain that `activity:read` excludes “Only You” activities; ask before ever considering `activity:read_all`.

## Done when

The three-activity read succeeds, the granted scope is verified, `.env` remains unprinted, and revocation steps are documented.
