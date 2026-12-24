# Automations

No automation is created by this starter pack. First complete the profile, connect only the required source, and run the workflow manually.

## Recommended sequence

1. Test `$daily-brief` in a normal Codex task.
2. If email is wanted, connect Gmail send-only and approve one test email.
3. Choose time, timezone, days, notification behavior, and whether the host can stay awake.
4. Ask Codex to create one existing-task scheduled heartbeat that runs `$daily-brief`.
5. Review the first several runs and adjust.

Do not schedule both a recovery email and a daily brief email. The brief can call the recovery logic once.

## Quiet-by-default prompt

“Run `$daily-brief` using the approved Athlete OS files. If required data is missing, the connection fails, or a meaningful safety/recovery concern appears, notify me and explain what action is needed. Otherwise send only the approved brief to the configured self-address. Do not modify the profile, plans, or source data.”

## Limits

Project-local scheduled tasks need the ChatGPT desktop app and computer available. Scheduled runs use unattended permissions, so keep access narrow. Manage, pause, run, or delete tasks from **Scheduled** in the desktop app.
