# Research basis

This edition uses official documentation and peer-reviewed evidence for architecture and safety. Reddit and YouTube are used only for practical observations and device-selection context.

## Findings that changed the starter pack

1. **Codex repo skills are real and discoverable in `.agents/skills`.** Each skill needs a folder and `SKILL.md` with `name` and `description`; invoke with `$skill-name`.[1]
2. **AGENTS.md is the durable project instruction surface.** Codex reads it from the project path and combines more-specific guidance lower in the tree.[2]
3. **Scheduled tasks should be tested manually first.** Project-local schedules require the desktop app and machine to be available; existing-chat schedules preserve context.[3]
4. **Remote is configured in the ChatGPT desktop/mobile apps, not through a made-up CLI command.** The host must be awake, online, and signed into the same account/workspace.[4]
5. **Strava uses short-lived OAuth access tokens and rotating refresh tokens.** `localhost`/`127.0.0.1` are allowed callback domains, and `activity:read` is the smallest useful activity scope for non-private activities.[5]
6. **Gmail OAuth is preferable to app passwords.** `gmail.send` permits sending without broad mailbox read/delete access; Google says app passwords are not recommended when Sign in with Google is available.[6][7]
7. **Inline speed skating is not just endurance running on wheels.** It combines aerobic and anaerobic demands with substantial lower-limb neuromuscular and technical demands, while sport-specific intervention evidence remains limited.[8]
8. **Rigid ACWR injury thresholds are not justified for adolescent athletes.** A systematic review found limited evidence for using ACWR to guide adolescent injury-risk decisions.[9]
9. **Load and readiness need several signals.** The IOC frames load broadly to include training, competition, psychological load, travel, and athlete wellbeing.[10]
10. **Youth strength training can be appropriate when individualized and supervised.** Technique, instruction, gradual progression, and suitable equipment are central.[11]
11. **Google Fit is a legacy integration path.** Google recommends Health Connect or Google Health; Google Fit APIs are supported only through the end of 2026.[12]
12. **Wearable data access differs by vendor.** Polar offers self-service AccessLink OAuth; Garmin Health API involves program approval; COROS provides export and partner API routes; Fitbit offers a Web API.[13][14][15][16]

## Practical evidence from Reddit and YouTube

- The Quantified Scientist’s Polar H10 testing supports using the chest strap as a strong exercise-HR reference, but one creator’s test is not a guarantee for every unit, activity, or setup.[17]
- Owners building personal dashboards repeatedly ask for direct-source imports and duplicate control instead of depending only on Strava. These are design signals, not scientific evidence.[18][19]
- Reddit discussions about readiness commonly report that trends plus feel are more useful than obeying a single daily score. This aligns with the conservative multi-signal design but remains anecdotal.[20]

## Sources

1. OpenAI. [Build skills](https://learn.chatgpt.com/docs/build-skills).
2. OpenAI. [Custom instructions with AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md).
3. OpenAI. [Scheduled tasks](https://learn.chatgpt.com/docs/app/automations).
4. OpenAI. [Remote connections](https://learn.chatgpt.com/docs/remote-connections).
5. Strava Developers. [Authentication](https://developers.strava.com/docs/authentication/) and [API reference](https://developers.strava.com/docs/reference/).
6. Google for Developers. [Choose Gmail API scopes](https://developers.google.com/workspace/gmail/api/auth/scopes).
7. Google Account Help. [Sign in with app passwords](https://support.google.com/accounts/answer/185833).
8. Zongze et al. [Physiological and Biomechanical Characteristics of Inline Speed Skating: A Systematic Scoping Review](https://www.mdpi.com/2076-3417/15/14/7994), 2025.
9. Dobbin et al. [Methods of Monitoring Internal and External Loads…in Adolescent Athletes](https://pmc.ncbi.nlm.nih.gov/articles/PMC10356657/), 2023.
10. Soligard et al. [IOC consensus statement on load in sport and risk of injury](https://pubmed.ncbi.nlm.nih.gov/27535989/), 2016.
11. Lloyd et al. [International consensus on youth resistance training](https://pubmed.ncbi.nlm.nih.gov/24055781/), 2014.
12. Android Developers. [Google Fit migration guide](https://developer.android.com/health-and-fitness/health-connect/migration/fit).
13. Polar. [AccessLink API](https://www.polar.com/accesslink-api/).
14. Garmin. [Health API](https://developer.garmin.com/gc-developer-program/health-api/).
15. COROS. [Partner API access](https://support.coros.com/hc/en-us/articles/53181766856724-Partner-API-Access) and [workout export](https://support.coros.com/hc/en-us/articles/360043975752-Exporting-Workout-Data-and-Uploading-to-3rd-Party-Apps).
16. Fitbit. [Web API Explorer](https://dev.fitbit.com/build/reference/web-api/explore/).
17. The Quantified Scientist. [Polar H10 Scientific Review](https://www.youtube.com/watch?v=YGMZNF7Lnmo), YouTube.
18. Reddit r/Garmin. [E-paper dashboard for Strava and Garmin athletes](https://www.reddit.com/r/Garmin/comments/1kwqkp0/).
19. Reddit r/Strava. [Built my own Strava Premium dashboard locally](https://www.reddit.com/r/Strava/comments/1qrz1ls/).
20. Reddit r/running. [Training decisions based on HRV/recovery data](https://www.reddit.com/r/running/comments/1qoezw4/).

## Evidence limits

Research on inline speed skating training interventions is much thinner than research on running, cycling, and ice speed skating. The system should label cross-sport transfer as an inference and prefer feedback from the athlete’s real skating, coach, timing, and video.
