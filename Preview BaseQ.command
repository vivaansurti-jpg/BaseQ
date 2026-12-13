#!/bin/bash
# Serves this folder at http://localhost:8000 (close this window to stop).
cd "$(dirname "$0")"
open "http://localhost:8000" 2>/dev/null &
python3 -m http.server 8000
