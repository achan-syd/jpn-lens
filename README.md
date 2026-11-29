# jpn-lens

A Chrome extension for Japanese learning. Highlight Japanese text on a page and read the translation in a side panel.

## Setup

Requires Node 22+, [pnpm](https://pnpm.io) and [just](https://github.com/casey/just).

```sh
just install   # also installs git hooks (lint, format, type check on commit)
just dev       # opens Chrome with the extension loaded
```

To load it manually: `chrome://extensions` → Developer mode → Load unpacked → `.output/chrome-mv3`.

## Commands

Run `just` to list everything.

```sh
just build     # production build
just compile   # type check
just lint      # ESLint
just format    # Prettier
just test      # Vitest
just check     # everything CI runs
```

## Architecture

See [docs/architecture.md](docs/architecture.md).
