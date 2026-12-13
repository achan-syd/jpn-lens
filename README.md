# jpn-lens

jpn-lens is a Chrome extension for learning Japanese. Highlight Japanese text on any page and a side panel helps you understand it, so you can read real Japanese like news and blogs without leaving the page.

- **Get the meaning fast:** see what a passage says without a separate translator.
- **Learn how it works:** see how a sentence is built, not just what it means.
- **Look up as you read:** check any word without losing your place.

## Getting Started

Install [just](https://github.com/casey/just), then clone the repo and run:

```sh
just setup   # installs Node and pnpm if missing, dependencies and the dictionary
just dev     # opens Chrome with the extension loaded
```

All commands (run `just` on its own to list them):

```sh
just setup      # set up everything needed for development
just install    # install dependencies
just jmdict     # download the English dictionary, if missing or outdated
just dev        # run in dev mode with hot reload
just dev-stage  # run in staging mode, with the staging features on
just build      # production build
just zip        # zip the build for the Web Store
just compile    # type check
just lint       # lint
just format     # format code
just test       # run unit tests
just check      # run everything CI runs
```

## Requirements

You need [Homebrew](https://brew.sh), [just](https://github.com/casey/just) and Chrome. `just setup` installs the rest.

Built with:

- **TypeScript:** the language.
- **[WXT](https://wxt.dev):** builds the extension.
- **React:** the side panel UI.
- **Tailwind CSS:** styling.

Libraries and data:

- **[sudachi](https://github.com/WorksApplications/sudachi.rs):** NLP library for Japanese text, run as WebAssembly through `sudachi-wasm333`. Extracts, decomposes and classifies words.
- **[JMdict](https://www.edrdg.org/jmdict/j_jmdict.html):** the Japanese-English dictionary data.
- **[jmdict-simplified](https://github.com/scriptin/jmdict-simplified):** JMdict as JSON, which is what the app loads. `just setup` downloads the build with example sentences.
- **[Tatoeba](https://tatoeba.org):** where those example sentences come from, in Japanese with English translations.

Chrome's built-in translator handles translation, so there's nothing to install for it.

## Project Structure

```
jpn-lens/
├── src/        the extension code
├── docs/       these docs
├── public/     static files: icons and the dictionaries
├── scripts/    helper scripts, like the JMdict download
└── ...         config files like wxt.config.ts, justfile and package.json
```

## Docs

See [docs/](docs/) for the architecture and how each part works.
