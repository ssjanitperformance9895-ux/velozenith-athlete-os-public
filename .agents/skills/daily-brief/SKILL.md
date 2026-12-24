---
name: daily-brief
description: Produce a phone-readable morning Athlete OS brief from today's approved plan, recovery context, event countdown, and current constraints. Use for daily guidance; do not send email unless separately authorized.
---

# Daily brief

Read the profile, approved weekly plan, latest recovery flag/review, event dossier, and current canonical data. Do not invent a session or readiness value when files are missing.

Return at most six short lines:

1. Today's planned session and intent
2. Recovery call from `$recovery-check` logic, with one reason
3. Warm-up or technique focus
4. Effort guardrail or safe modification
5. Event countdown/phase if confirmed
6. One practical recovery/fueling/focus action

Keep sensitive health detail out of email-ready output. Draft in chat first. Use `$email-me` only when the user explicitly asks to send or an approved automation authorizes it.
