# Day 8b — Connect Gmail send-only

## What you need to do

You will create Google OAuth credentials, type them into `.env`, and approve only email sending. Never paste credentials, refresh tokens, authorization codes, or callback URLs containing `code=` into chat.

## Prompt for Codex

> Read `AGENTS.md`, `docs/PRIVACY_SECURITY.md`, and Google’s current Gmail OAuth/scope documentation. Guide me one checkpoint at a time and wait after each.
>
> 1. Explain that OAuth “Sign in with Google” is the default. Request only `https://www.googleapis.com/auth/gmail.send`; do not request mailbox read, compose, modify, or full-mail scope.
> 2. Guide me through creating a Google Cloud project, enabling Gmail API, configuring the consent screen for personal testing, and creating a Desktop or local web OAuth client with `http://localhost:8788/callback` as appropriate.
> 3. Tell me exactly which values to type into `.env`; do not read or print them.
> 4. Build a local loopback OAuth helper with state verification. Capture the one-time code locally and store the refresh token in `.env` without logs.
> 5. Test by drafting a “connection ready” email to my own approved address. Show subject and body, then wait for explicit approval before sending.
> 6. Send once, report non-secret success metadata, and explain revocation.
>
> App passwords are only an optional fallback if OAuth cannot be used and I explicitly choose it; Google does not recommend them as the default. Never use my normal Google password.

## Done when

The `gmail.send` scope is verified and one explicitly approved self-email arrives.
