# Architecture

## Overview

### Workflow

```mermaid
flowchart LR
  subgraph browser [Browser]
    direction LR
    subgraph pageBox [Page]
      page[Web page]
      content[Content script]
    end

    background[Background worker]

    subgraph panelBox [Side panel]
      app[App]
      display[Display]
    end
  end

  subgraph services [Services]
    decompose[Decompose]
    translate[Translate]
    search[Search dictionary]
  end

  page -->|text selected| content
  content -->|send text| background
  background -->|save selection| app
  app -->|split text| decompose
  decompose -->|rebuilt text| translate
  decompose -->|segments| search
  decompose -->|segments| display
  translate -->|translation| display
  search -->|entries| display

  classDef extension fill:#e8f0fe,stroke:#4a6fa5,color:#1f2937
  classDef ui fill:#fff4e5,stroke:#c28a3d,color:#1f2937
  classDef service fill:#e6f4ea,stroke:#4f8a5b,color:#1f2937
  class page,content,background extension
  class app,display ui
  class decompose,translate,search service
```

### Components

```mermaid
classDiagram
  namespace Browser {
    class ContentScript {
      <<page>>
      +watchHighlights()
      +watchCopies()
      +send(text)
    }
    class BackgroundWorker {
      <<page>>
      +detectLanguage(text)
      +saveSelection(text, language)
    }
    class SessionStorage {
      <<page>>
      +selectedText
      +language
    }
    class App {
      <<side panel>>
      +readSelection()
      +showSelection()
    }
    class SelectionContainer {
      <<side panel>>
      +showSelection(segments)
      +showTranslation(text)
    }
    class DictionaryContainer {
      <<side panel>>
      +showEntries(entries)
    }
  }

  namespace Services {
    class Decomposers {
      +splitText(text) Segment[]
    }
    class DictionarySearch {
      +findEntries(segments) Entry[]
    }
    class Translation {
      +translate(text) string
    }
    class Kuromoji {
      <<library>>
      +tokenize(text) Token[]
    }
    class JMdict {
      <<library>>
      +lookUp(word) Entry
    }
    class JLPT {
      <<library>>
      +levelOf(word, reading) Level
    }
    class ChromeTranslator {
      <<library>>
      +translate(text) string
    }
  }

  ContentScript --> BackgroundWorker : text-highlighted message
  BackgroundWorker --> SessionStorage : save selection
  App ..> SessionStorage : read selected text

  App *-- SelectionContainer : shows translation
  App *-- DictionaryContainer : shows dictionary entries

  App --> Decomposers : split text
  App --> DictionarySearch : search terms
  App --> Translation : translate

  Decomposers --> Kuromoji : tokenize input
  Kuromoji ..> Decomposers : tokens
  DictionarySearch --> JMdict : look up word
  JMdict ..> DictionarySearch : entry
  DictionarySearch --> JLPT : look up level
  JLPT ..> DictionarySearch : level
  Translation --> ChromeTranslator : translate text
  ChromeTranslator ..> Translation : translation
```

Solid lines are calls. Dotted lines are data being read or returned. Each service wraps one library.

## Directory Structure

```
src/
├── assets/
├── config/                 feature flags per build mode
├── entrypoints/            what Chrome loads
│   ├── background/         handles highlights and the right-click menu
│   ├── content.ts          watches for highlighted text, and copied text on Google Docs
│   └── sidepanel/          UI display
│       ├── App.tsx
│       ├── screens/        rendering only, nested as on screen
│       │   ├── EmptyScreen/
│       │   └── SelectionScreen/
│       │       ├── SelectionContainer/
│       │       └── DictionaryContainer/
│       ├── ui/             reusable components
│       └── hooks/          state and logic
│
├── services/               core logic
│   ├── languages.ts        the supported languages
│   │
│   ├── decomposers/        tokenization logic
│   │   ├── index.ts
│   │   ├── model/
│   │   │   ├── types.ts
│   │   │   └── partOfSpeech.ts
│   │   └── languages/
│   │       └── japanese/
│   │           ├── kuromojiLoader.ts
│   │           ├── kuromojiRules.ts
│   │           └── kuromojiTags.ts
│   │
│   ├── dictionary-search/  dictionary search logic
│   │   ├── index.ts
│   │   ├── model/
│   │   │   └── types.ts
│   │   └── languages/
│   │       └── japanese/
│   │           ├── model/
│   │           └── providers/
│   │               ├── jlpt/
│   │               └── jmdict/
│   │
│   ├── retrieval/          saves and reads the highlighted text
│   │   ├── index.ts
│   │   ├── model/
│   │   └── storage/
│   │
│   └── translation/        translation logic
│       ├── index.ts
│       ├── model/
│       └── providers/      Chrome's built-in translator
│
└── utils/                  messaging between content script and background
```
