# List available recipes
default:
    @just --list

# Install dependencies
install:
    pnpm install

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
