# List available recipes
default:
    @just --list

# Set up everything needed for development
setup: && install jmdict
    #!/usr/bin/env bash
    set -euo pipefail
    for tool in node pnpm; do
        command -v "$tool" >/dev/null || brew install "$tool"
    done

# Install dependencies
install:
    pnpm install

# Download the English JMdict and its example sentences, if missing or outdated
jmdict:
    pnpm jmdict

# Run in dev mode with hot reload
dev:
    pnpm dev

# Run in staging mode: the features staging turns on
dev-stage:
    pnpm dev:stage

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
