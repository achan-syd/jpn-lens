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
just deps       # install dependencies
just jmdict     # download the English dictionary, if missing or outdated
just jlpt       # download the JLPT levels, if missing or outdated
just tatoeba    # download the latest example sentences, replacing older ones
just dev        # run in dev mode with hot reload, -r starts fresh
just stage      # run in staging mode
just build      # production build
just install    # build, then open Chrome's extensions page to load it
just zip        # zip the build for the Web Store
just compile    # type check
just lint       # lint
just format     # format code
just test       # run unit tests
just check      # run everything CI runs
```

## Requirements

You need [just](https://github.com/casey/just) and Chrome, plus [Homebrew](https://brew.sh) on macOS or apt, dnf or pacman on Linux. `just setup` installs the rest.

Built with:

- **TypeScript:** the language.
- **[WXT](https://wxt.dev):** builds the extension.
- **React:** the side panel UI.
- **Tailwind CSS:** styling.

Libraries and data:

- **[kuromoji](https://github.com/patdx/kuromoji.js):** NLP library for Japanese text. Extracts, decomposes and classifies words.
- **[JMdict](https://www.edrdg.org/jmdict/j_jmdict.html):** the Japanese-English dictionary data.
- **[jmdict-simplified](https://github.com/scriptin/jmdict-simplified):** JMdict as JSON, linked to example sentences.
- **[Tatoeba](https://tatoeba.org):** example sentence database.
- **[open-anki-jlpt-decks](https://github.com/jamsinclair/open-anki-jlpt-decks):** JLPT vocabulary levels, from [tanos.co.uk](https://www.tanos.co.uk/jlpt/).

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
