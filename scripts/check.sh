#!/usr/bin/env bash
# Verifica a sintaxe do JavaScript e gera o build.
set -euo pipefail
cd "$(dirname "$0")/.."
node --check js/app.js && echo "JS: sintaxe OK"
python3 scripts/build.py
