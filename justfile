# List available recipes
default:
    @just --list

# Set up everything needed for development
setup: tools deps jmdict jlpt tatoeba

# Install the tools development needs
[macos]
tools:
    brew install node pnpm shellcheck

# Install the tools development needs
[linux]
tools:
    #!/usr/bin/env bash
    set -euo pipefail
    if command -v apt-get >/dev/null; then
        sudo apt-get install -y nodejs npm shellcheck curl bzip2
    elif command -v dnf >/dev/null; then
        sudo dnf install -y nodejs npm ShellCheck curl bzip2
    elif command -v pacman >/dev/null; then
        sudo pacman -S --needed --noconfirm nodejs npm shellcheck curl bzip2
    else
        echo "Install node, pnpm, shellcheck, curl and bzip2 yourself" >&2
        exit 1
    fi
    command -v pnpm >/dev/null || sudo npm install --global pnpm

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

# Run in dev mode with hot reload
dev:
    pnpm dev

# Run in staging mode: the features staging turns on
stage:
    pnpm dev:stage

# Production build
build:
    pnpm build

# Build and open Chrome's extensions page; load .output/chrome-mv3 once, then reload it after each install
[macos]
install: build
    open -a "Google Chrome" chrome://extensions

# Build and open Chrome's extensions page; load .output/chrome-mv3 once, then reload it after each install
[linux]
install: build
    #!/usr/bin/env bash
    set -euo pipefail
    browser=$(command -v google-chrome || command -v chromium) || {
        echo "Chrome is not installed" >&2
        exit 1
    }
    nohup "$browser" chrome://extensions >/dev/null 2>&1 &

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
