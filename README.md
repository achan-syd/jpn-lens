# jpn-lens

A Chrome extension for Japanese learning. Highlight Japanese text on a page and read the translation in a side panel.

## Setup

Requires Node 22+ and pnpm.

```sh
pnpm install   # also installs git hooks (lint, format, type check on commit)
pnpm dev       # opens Chrome with the extension loaded
```

To load it manually: `chrome://extensions` → Developer mode → Load unpacked → `.output/chrome-mv3`.

## Scripts

```sh
pnpm build         # production build
pnpm compile       # type check
pnpm lint          # ESLint
pnpm format        # Prettier
pnpm test          # Vitest
```

## Architecture

See [docs/architecture.md](docs/architecture.md).
