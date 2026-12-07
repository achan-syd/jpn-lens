# jpn-lens

A Chrome extension for Japanese learning. Highlight Japanese text on a page and read the translation in a side panel.

## Setup

Requires [Homebrew](https://brew.sh), [just](https://github.com/casey/just) and Chrome. `just setup` installs Node, pnpm and jq if missing.

```sh
just setup     # installs tools, dependencies, git hooks and JMdict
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
