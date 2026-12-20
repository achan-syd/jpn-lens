# List available recipes
default:
    @just --list

# Set up everything needed for development
setup: && deps jmdict jlpt tatoeba
    #!/usr/bin/env bash
    set -euo pipefail
    for tool in node pnpm shellcheck; do
        command -v "$tool" >/dev/null || brew install "$tool"
    done

# Install dependencies
deps:
    pnpm install

# Download the English JMdict with example sentences, if missing or outdated
jmdict:
    pnpm jmdict

# Download the JLPT vocabulary levels, if missing or outdated
jlpt:
    pnpm jlpt

# Download the latest Tatoeba example sentences, replacing any older ones
tatoeba:
    pnpm tatoeba

# Run in dev mode with hot reload; -r or --reset starts with a fresh Chrome profile
dev *flags:
    #!/usr/bin/env bash
    set -euo pipefail
    for flag in {{ flags }}; do
        case "$flag" in
            -r | --reset) rm -rf .wxt/chrome-data ;;
            *) echo "unknown flag: $flag" >&2; exit 1 ;;
        esac
    done
    pnpm dev

# Run in staging mode: the features staging turns on
stage:
    pnpm dev:stage

# Production build
build:
    pnpm build

# Build and open Chrome's extensions page; load .output/chrome-mv3 once, then reload it after each install
install: build
    open -a "Google Chrome" chrome://extensions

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
