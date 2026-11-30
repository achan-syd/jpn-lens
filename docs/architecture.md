# Architecture

## Data flow

```mermaid
flowchart LR
  A[Content script<br/>watches highlights] -->|text-highlighted message| B[Background worker<br/>saves the selected text]
  M[Right-click<br/>Lens it] --> B
  B --> C[(Session storage)]
  C --> D[Side panel<br/>shows the selected text]
```

## Layout

```
src/
├── entrypoints/            WXT wiring only
│   ├── background.ts
│   ├── content.ts
│   └── sidepanel/
├── modules/                one folder per feature
│   ├── retrieval/          the highlighted text: save, read, show
│   │   ├── index.ts        public API, no React
│   │   ├── ui.ts           public API, React
│   │   ├── storage/        saves and reads the text
│   │   ├── hooks/          state and logic for the UI
│   │   └── components/     rendering only
│   └── translation/        placeholders for now
│       ├── model/          types and interfaces
│       ├── providers/      adapters for external APIs
│       ├── hooks/
│       └── components/
└── shared/                 used by 2+ modules
    ├── styles/
    │   └── theme.css       Tailwind import and design tokens
    ├── languages.ts
    └── messages.ts
```

Module boundaries are enforced by ESLint: code outside a module imports only `index.ts` or `ui.ts`, and components never import `storage/` or `providers/`.
