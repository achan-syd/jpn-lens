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
        install='sudo apt-get install -y'; shellcheck=shellcheck
    elif command -v dnf >/dev/null; then
        install='sudo dnf install -y'; shellcheck=ShellCheck
    elif command -v pacman >/dev/null; then
        install='sudo pacman -S --needed --noconfirm'; shellcheck=shellcheck
    else
        echo "Install node, pnpm, shellcheck, curl and bzip2 yourself" >&2
        exit 1
    fi
    packages=()
    command -v node >/dev/null || packages+=(nodejs npm)
    command -v shellcheck >/dev/null || packages+=("$shellcheck")
    command -v curl >/dev/null || packages+=(curl)
    command -v bzcat >/dev/null || packages+=(bzip2)
    [[ ${#packages[@]} -eq 0 ]] || $install "${packages[@]}"
    if ! command -v pnpm >/dev/null; then
        if command -v corepack >/dev/null; then corepack enable pnpm; else npm install --global pnpm; fi
    fi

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
