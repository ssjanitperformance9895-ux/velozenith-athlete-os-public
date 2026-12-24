# Contributing feedback

Velozenith Athlete OS is an early public alpha. Useful feedback is welcome: reproducible bugs, setup problems, accessibility concerns and ideas grounded in real workflows.

## Report a problem

Use the issue templates. Include the OS, Python version, what you expected, what happened, and minimal reproduction steps. Use synthetic example records instead of real athlete or health data. Never include credentials, email addresses, personal schedules, or raw device exports.

## Verify locally

```sh
python3 --version
python3 -m unittest discover -s tests -v
python3 app/server.py
```

Keep the server on loopback. Stop it after testing and keep personal data out of Git.

## Project status

Check [the roadmap](docs/ROADMAP.md) before proposing substantial features. A reuse license has not yet been granted, so feedback and suggestions are welcome, but permission to distribute or reuse the project is not implied. The maintainer will confirm contribution and reuse terms before accepting code contributions.
