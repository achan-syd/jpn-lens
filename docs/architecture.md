# Architecture

## Data flow

```mermaid
flowchart LR
  A[Content script<br/>reads highlight] -->|selection| B[Background worker<br/>calls external APIs]
  B -->|result| C[Side panel<br/>shows translation]
```

## Layout

```
src/
├── entrypoints/            WXT wiring only
│   ├── background.ts
│   ├── content.ts
│   └── sidepanel/
├── modules/                one folder per feature
│   └── translation/
│       ├── model/          types and interfaces
│       ├── providers/      adapters for external APIs
│       ├── hooks/          state and logic for the UI
│       └── components/     rendering only
└── shared/
    ├── languages.ts
    └── messages.ts
```
