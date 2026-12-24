# Decisions

## 2026-09-11 — Real Codex repository skills

Use `.agents/skills/<skill-name>/SKILL.md` with YAML `name` and `description`. Keep top-level `skills/` only as a visible compatibility guide. This follows current Codex discovery behavior and replaces `.claude/skills`.

## 2026-09-11 — Prompts remain course guides

Keep `prompts/00…09` as human-readable day cards. Reusable operation logic belongs in Codex skills; the day cards explain what the athlete must do and when Codex must pause.

## 2026-09-11 — Multiple evidence sources

Strava is a secondary platform, not the sole truth. Raw exports, source-specific processed records, and canonical records stay separate. The system preserves conflicts and provenance instead of silently averaging them.

## 2026-09-11 — Source authority depends on the metric

Polar H10 is preferred for exercise HR when properly recorded. Passive HR/sleep comes from the consistent overnight wearable source. GPS/speed/laps come from the recording device or timing system. Subjective RPE, symptoms, and context remain first-class data.

## 2026-09-11 — Training rules are guardrails, not formulas

Do not force endurance-running 80/20, a 10% weekly rule, ACWR thresholds, or watch readiness scores onto sprint skating. Use event demands, training history, technique quality, sprint exposure, total load, school/life stress, symptoms, and coach guidance.

## 2026-09-11 — Recovery is multi-signal

ACWR has limited evidence as an adolescent injury predictor. HRV and resting HR are useful as individual trends but not standalone commands. Pain, illness signs, worsening performance, sleep, mood, and professional guidance can outweigh device scores.

## 2026-09-11 — Gmail OAuth by default

Use OAuth with the narrow `gmail.send` scope. Google does not recommend app passwords as the default. Sending email is an external action and requires explicit authorization, including through a user-approved automation.

## 2026-09-11 — Truly offline dashboard

The dashboard keeps the original `DATA`-object snapshot pattern but removes the Chart.js CDN so double-clicking the file works without internet. Missing values render as unavailable instead of fake zeroes.

## Future decisions

- TODO: chosen watch/GPS and export route
- Confirmed: private personal edition now; a future public edition needs explicit authorization
- TODO: data-sharing roles for skating coach, strength coach, nutritionist, and parent/guardian
- Manual workspace records use SQLite now. Device ingestion remains separate and unimplemented.

## 2026-09-12 — Working personal application

Extend the existing standalone HTML/CSS design with modular vanilla JavaScript and a Python standard-library loopback server. No new frontend build dependency is needed. The earlier dated HTML snapshot remains immutable history; the working application is under app/. SQLite holds manual records outside Git; these are not canonical device records.

Personal context, imported references, health files, source registry and database stay out of Git. Code and generic workflows go to a private repository. Public availability does not follow automatically from a stable release.
