#!/usr/bin/env bash
# Check "checksum  file" lines from stdin; macOS has shasum, Linux sha256sum
set -euo pipefail

if command -v sha256sum >/dev/null; then sha256sum -c -; else shasum -a 256 -c -; fi
