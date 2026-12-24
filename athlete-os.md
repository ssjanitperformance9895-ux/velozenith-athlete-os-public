# My Athlete OS

## The system

```text
Profile + goals + life constraints
            ↓
Raw device/app exports → normalized source records → canonical sessions
            ↓                         ↓
      plans and reviews         dashboard snapshots
            ↓                         ↓
   daily decisions ← recovery context → coach/nutritionist views later
```

## What each part does

- [[athlete-profile-template]] becomes `athlete-profile.md` after the interview.
- [[training]] stores the long-range plan and dated weekly plans.
- [[reviews]] stores dated planned-vs-actual reviews.
- [[races]] stores event dossiers and approved race-day plans.
- [[health]] stores only notable recovery flags or user-requested notes.
- [[data/README]] explains immutable raw, processed, and canonical data.
- [[dashboard/dashboard-template]] is the offline, `DATA`-object snapshot template.
- [[.agents/skills]] contains the workflows Codex can invoke with `$skill-name`.

## The weekly operating loop

1. Monday: run `$weekly-review`, then `$plan-my-week`.
2. Each training day: run `$daily-brief`; use `$recovery-check` if something feels off or recovery data changes.
3. After a meaningful new export: run `$import-training-data`.
4. When you want a visual refresh: run `$update-dashboard`.
5. Keep old plans, reviews, raw exports, and dashboard snapshots; history is part of the value.

## What comes later

Velozenith Life OS can add study load, nutritionist and coach views, training blocks, experiments, and longitudinal reports. Those modules should read the same canonical data and permission model rather than creating competing copies.
