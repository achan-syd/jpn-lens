# Architecture

## Data flow

```mermaid
flowchart LR
  A[Content script<br/>watches highlights] -->|text-highlighted message| B[Background worker<br/>detects the language and saves the text]
  M[Right-click<br/>Lens it] --> B
  B --> C[(Session storage)]
  C --> D[Side panel<br/>splits the text into words with kuromoji, shows them, and translates the rebuilt text]
```

The kuromoji dictionary (~17 MB) is copied into `public/dict/` on install and loaded once per open side panel.

## Layout

```
src/
├── entrypoints/            WXT wiring only
│   ├── background.ts
│   ├── content.ts
│   └── sidepanel/
├── modules/                one folder per feature
│   ├── decomposer/         splits a selection into words
│   │   ├── index.ts        public API, no React
│   │   ├── ui.ts           public API, React
│   │   ├── model/          Word types, the rules interface and recompose
│   │   ├── languages/      language detection and per-language rules
│   │   │   └── japanese/   kuromoji loader, tags and rules
│   │   ├── hooks/          useDecomposition
│   │   └── components/     DecomposedText
│   ├── retrieval/          the highlighted text: save, read, show
│   │   ├── index.ts        public API, no React
│   │   ├── ui.ts           public API, React
│   │   ├── model/          the SelectedText type
│   │   ├── storage/        saves and reads the selection
│   │   ├── hooks/          state and logic for the UI
│   │   └── components/     rendering only
│   ├── dictionary/         word meanings from JMdict
│   │   ├── index.ts        public API, no React
│   │   ├── lookUpWords.ts  words in, entries out
│   │   ├── model/          DictionaryEntry and Sense
│   │   ├── providers/      loads the bundled JMdict
│   │   └── search/         what to search for, and the search itself
│   └── translation/        Japanese to English
│       ├── ui.ts           public API, React
│       ├── model/          the Translation type
│       ├── providers/      Chrome's built-in translator
│       ├── hooks/          useTranslation
│       └── components/     TranslationCard, TranslatedText
└── shared/                 used by 2+ modules
    ├── styles/
    │   └── theme.css       Tailwind import and design tokens
    ├── languages.ts
    └── messages.ts
```

Module boundaries are enforced by ESLint: code outside a module imports only `index.ts` or `ui.ts`, and components never import `storage/` or `providers/`.
