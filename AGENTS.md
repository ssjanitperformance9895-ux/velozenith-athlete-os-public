# Athlete OS — Codex project instructions

## Mission

Build and operate a local-first Athlete OS for a sprint-focused inline speed skater. Keep cycling, gym/strength, recovery, and future Velozenith Athlete + Student Life OS modules compatible. Never invent missing personal data.

## Start every task

1. Read `athlete-profile.md` if it exists; otherwise read `athlete-profile-template.md` and do not pretend the profile is complete.
2. Read `docs/PROJECT_STATE.md` and the specific prompt/skill relevant to the task.
3. Inspect `data/source-registry.json` and available files before claiming a connection or data history.
4. State what is confirmed, missing, estimated, or inferred.

## Data invariants

- No app is the single source of truth. Apply `docs/DATA_SOURCE_POLICY.md` by metric and context.
- Keep original exports immutable in `data/raw/<source>/`; never edit, rename without recording it, or silently overwrite them.
- Normalize into `data/processed/<source>/`; combine only into `data/canonical/` with source IDs, timestamps, units, transformation version, and confidence.
- Polar H10 is preferred for exercise HR when actually recorded. Passive HR/sleep belongs to a consistent overnight source. GPS, timing, and lap data belong to the recording device or official timing source.
- Use metric units in outputs while retaining original units in provenance.
- Detect duplicates; do not sum the same session synced through multiple platforms.
- Missing data stays missing. Do not turn absent data into zero.

## Training and recovery guardrails

- Ask age/age band, training history, current symptoms, coach-led sessions, and schedule before prescribing a plan.
- Keep guidance conservative and age-aware. For a youth athlete, prioritize technique, supervision, gradual exposure, sleep, school/life load, and enjoyment.
- Do not diagnose, clear injury, prescribe medication/supplements, or override a coach/clinician. Escalate concerning symptoms to a trusted adult and qualified professional.
- Treat 80/20, polarized training, the 10% rule, ACWR, HRV, resting HR, and wearable readiness as context—not universal laws or injury predictions.
- Distinguish sprint acceleration, maximum speed, speed endurance, technical skating, aerobic support, and strength load.
- Fueling must branch by event duration. Do not apply ultra-endurance hourly intake formulas to short sprint events.

## Privacy and external actions

- Never ask for secrets, passwords, access tokens, refresh tokens, or OAuth authorization codes in chat. Capture or enter them locally into `.env`.
- Do not print `.env`, tokens, or secret-bearing URLs.
- Use least-privilege OAuth scopes. Strava is read-only; Gmail defaults to send-only.
- Draft before any external send. Send only after explicit user approval or inside an explicitly authorized scheduled automation.
- Do not publish personal profiles, health data, raw exports, dashboards, or credentials.

## Codex conventions

- `AGENTS.md` is durable repository guidance.
- Real repo-local skills live at `.agents/skills/<name>/SKILL.md` and include YAML frontmatter. Invoke them with `$skill-name` in Codex.
- `prompts/` contains step-by-step course cards, not deprecated Codex custom prompts.
- Save dated plans, reviews, race files, health flags, and dashboard snapshots without overwriting history.
- Before changing `athlete-profile.md`, show a proposed diff and obtain confirmation unless the user explicitly requested the exact change.
- When research is requested, prefer primary/official sources; use Reddit and YouTube as practical or anecdotal evidence and label them accordingly.

## File map

- Architecture: `docs/DATA_ARCHITECTURE.md`
- Source selection: `docs/DATA_SOURCE_POLICY.md`
- Import steps: `docs/IMPORT_GUIDE.md`
- Privacy: `docs/PRIVACY_SECURITY.md`
- Research basis: `docs/RESEARCH_BASIS.md`
- Current status: `docs/PROJECT_STATE.md`

## Communication

Use plain English. Lead with the decision and evidence. Ask one material question at a time in guided setup. Explain exactly what the user needs to do next and stop when the prompt says to wait.
