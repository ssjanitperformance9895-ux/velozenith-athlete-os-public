# Day 6c — Inspect or customize the recovery skill

## What you need to do

Tell Codex which recovery signals you actually track and how consistently: sleep, resting HR, HRV, soreness, stress, motivation, cycle context if relevant, and symptoms.

## Prompt for Codex

> Inspect `.agents/skills/recovery-check/SKILL.md` and its readiness reference. Read current evidence in `docs/RESEARCH_BASIS.md`. Interview me one question at a time about available inputs and how I tend to overreach.
>
> Propose only personal tuning that is supported by my answers. Keep ACWR descriptive, avoid universal thresholds, and preserve the symptom escalation hierarchy. Show the exact skill diff and wait before editing.
>
> After the skill is confirmed, run it once manually. Only then, if I explicitly ask for a schedule, create a quiet existing-task heartbeat at my chosen time. It should notify me only on a meaningful recovery concern, required input, or failure—not every normal morning. Explain how to pause/delete it in Scheduled.

## Done when

The skill is validated, tested once, and any automation was explicitly approved.
