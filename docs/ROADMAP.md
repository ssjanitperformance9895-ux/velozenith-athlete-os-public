# Athlete OS development roadmap

The source course covers profile setup, Strava, planning, coaching philosophy, reviews, race research, fueling, recovery, dashboard, email briefs, remote use and a project map. The repository preserves the adapted course cards and eight Codex skills. Example personal details in the supplied course are not athlete facts.

| Capability | Personal alpha | Remaining before stable |
|---|---|---|
| Personal context | Local context/evidence viewer, search, additive corrections | Complete accessible history coverage where possible; user-approved profile |
| Dashboard | Working local app, light/dark/system, responsive navigation | Longer personal use and refinement |
| Records | Persistent manual sessions, study, plans, recovery, reviews, race notes | Editing/archive with revision history; restore workflow in UI |
| App consolidation | Named source preparation, data policy and immutable raw folder conventions | Real vendor parsers, mapping preview, approved import, dedupe validation |
| Strava | Read-only setup course | OAuth, local credential handling and sync integration after access is provided |
| Weekly planning and reviews | Codex skills, copyable app workflows and saved notes | Current profile/schedule, real history, reviewed output |
| Coaching philosophy | Research-informed workflow | Athlete-specific interview, researched philosophy and approval |
| Race research / fueling | Course and skill | Actual event inputs and reviewed, sprint-appropriate outputs |
| Recovery | Observations and conservative workflow | Baselines, current symptoms/schedule and individual review |
| Daily brief / email | Local request workflow, original course | Optional authorized send-only integration and scheduling |
| Phone / anywhere | Responsive layout | Verified private remote access; current app runs locally only |
| Project map | App map and linked course documents | Optional Obsidian walkthrough |
| GitHub | Public source snapshot, separate private personal workspace | Publish reviewed releases and triage feedback |

## Stability gates

- Actual import fixtures with known dates, units and duplicated sessions pass reconciliation tests.
- Verified local backup and restore, failure recovery, privacy review, and safe credential management.
- No false connected, approved-profile, readiness or training-completion claims.
- Personal use reveals no unresolved saving, navigation, accessibility or mobile layout defects.
- Athlete-specific coaching inputs are confirmed before prescriptions.
- User accepts the personal release. This never automatically authorizes public sharing.

Until these pass, the product is an alpha. API-dependent work can wait; independent software work should continue as needed.

## Public development milestones

### 0.1 — Make the alpha reproducible
- [x] Publish clean source, setup instructions and local test workflow.
- [x] Select a public reuse license and document its terms (MIT for original project material).
- [ ] Provide screenshots of the app using synthetic records only.
- [ ] Verify fresh installs on macOS and Linux; document Windows support separately.
- [ ] Collect reproducible bug reports and usability feedback.

### 0.2 — Reliable records and imports
- [ ] Add edit/archive and restore workflows with history.
- [ ] Add synthetic vendor export fixtures, validation and duplicate detection.
- [ ] Show import preview, rejected records and source provenance.
- [ ] Test empty, duplicate, timezone and malformed input cases.

### 0.3 — Useful performance insights
- [ ] Implement transparent session summaries and measured trends.
- [ ] Distinguish recorded observations, estimates and missing data.
- [ ] Add useful local views for training and recovery without automated clinical decisions.

### Before a stable 1.0
- [ ] Resolve documented stability gates, security review and backup/restore tests.
- [ ] Validate accessibility and responsive layout with real usage.
- [ ] Review user feedback and publish a supported-version policy.

Milestones are targets, not delivery promises. Actual progress is tracked through tested changes and issues.
