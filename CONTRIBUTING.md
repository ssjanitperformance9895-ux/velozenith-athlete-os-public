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

Check [the roadmap](docs/ROADMAP.md) before proposing substantial features. Original project material is available under the [MIT license](LICENSE). Code contributions must be your own work or compatible with the project's license; retain third-party notices and identify any separately licensed material. The maintainer reviews contributions before merging.
