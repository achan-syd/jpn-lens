# List available recipes
default:
    @just --list

# Set up everything needed for development
setup: && install jmdict
    #!/usr/bin/env bash
    set -euo pipefail
    for tool in node pnpm jq; do
        command -v "$tool" >/dev/null || brew install "$tool"
    done

# Install dependencies
install:
    pnpm install

# Download the English JMdict, if missing
jmdict:
    #!/usr/bin/env bash
    set -euo pipefail
    [[ -f data/jmdict-eng.json ]] && exit 0
    mkdir -p data
    url=$(curl -fsSL https://api.github.com/repos/scriptin/jmdict-simplified/releases/latest |
        jq -r '.assets[].browser_download_url | select(test("/jmdict-eng-[0-9][^/]*\\.json\\.tgz$"))')
    curl -fL "$url" | tar -xzO > data/jmdict-eng.json.tmp
    mv data/jmdict-eng.json.tmp data/jmdict-eng.json

# Run in dev mode with hot reload
dev:
    pnpm dev

# Production build
build:
    pnpm build

# Zip the build for the Web Store
zip:
    pnpm zip

# Type check
compile:
    pnpm compile

# Lint
lint:
    pnpm lint

# Format code
format:
    pnpm format

# Run unit tests
test:
    pnpm test

# Run everything CI runs
check: compile lint
    pnpm format:check
    pnpm test
    pnpm build
