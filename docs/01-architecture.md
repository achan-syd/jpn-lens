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
├── assets/                 theme.css: Tailwind import and design tokens
├── config/                 features.ts: which features each mode has; featureFlags.ts: the build-time flags
├── entrypoints/            WXT wiring and the side panel UI
│   ├── background/         index.ts wires contextMenus.ts and selectionHandler.ts
│   ├── content.ts
│   └── sidepanel/
│       ├── App.tsx
│       ├── components/     rendering only
│       └── hooks/          state and logic for the UI
├── services/               logic with no React; one folder per feature
│   ├── languages.ts        the supported languages
│   ├── decomposers/        splits a selection into words
│   │   ├── index.ts        public API
│   │   ├── model/          TextSegment, PartOfSpeech and the rules interface
│   │   └── languages/      language detection and per-language rules
│   │       └── japanese/   kuromoji loader, tags and rules
│   ├── dictionary-search/  JMdict, loaded when the side panel starts
│   │   ├── index.ts
│   │   ├── model/          DictionaryEntry, the shape every language shares
│   │   └── languages/      per-language dictionaries
│   │       └── japanese/   model/ has JapaneseEntry; providers/jmdict loads JMdict
│   ├── retrieval/          the highlighted text: save, read, watch
│   │   ├── index.ts
│   │   ├── model/          the SelectedText type
│   │   └── storage/        saves and reads the selection
│   └── translation/        Japanese to English
│       ├── index.ts
│       ├── model/          the Translation type
│       └── providers/      Chrome's built-in translator
└── utils/
    └── messaging.ts        messages between content script and background
```

Boundaries are enforced by ESLint: code outside a service imports only its `index.ts`, and components import only types from services.
