#!/bin/zsh
cd "${0:A:h}"
if ! command -v python3 >/dev/null; then
  echo "Python 3 is required. Ask Codex to help install it."
  read -k 1
  exit 1
fi
if curl --fail --silent --max-time 2 "http://127.0.0.1:8787/api/state" -o /dev/null; then
  open "http://127.0.0.1:8787"
else
  python3 app/server.py --open-browser
fi
