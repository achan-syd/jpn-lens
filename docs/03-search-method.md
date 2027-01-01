## 03 Search Method

The search turns the decomposed segments into dictionary entries: it looks up each word, adds related forms when you select a single word, and digs into compound words.

```mermaid
flowchart TD
  A["Segments from the decomposer"] --> B["Skip grammar words and symbols<br/><code>isSearchable</code>"]
  B --> C{"Is it a single word<br/>or a passage?<br/><code>segments.length === 1</code>"}
  C -->|"Single word"| D["Search each segment<br/><code>searchSegment(segment, true)</code>"]
  C -->|"Passage"| E["Search each segment<br/><code>searchSegment(segment, false)</code>"]

  D --> F
  E --> F

  F["Find the segment's own entry<br/><code>lookupEntryOf</code>"] --> G{"Is the text as written<br/>in the dictionary?"}
  G -->|"Yes"| K
  G -->|"No"| H["Try the dictionary form, e.g. 食べた → 食べる<br/><code>lookupWord(dictionaryForm)</code>"]
  H --> I{"Found?"}
  I -->|"Yes"| K
  I -->|"No"| J["Try the noun before する, e.g. 決定する → 決定<br/><code>lookupSuruNoun</code>"]
  J --> K

  K{"Is it a single word?"}
  K -->|"Yes"| L["Add verbs and adjectives that start with it, e.g. 防 → 防ぐ<br/><code>lookupInflectedWords</code>"]
  K -->|"No"| M
  L --> M

  M{"Is it a compound word?<br/><code>isCompound</code>"}
  M -->|"Yes"| N["Search each part, e.g. 総合情報 → 総合, 情報<br/><code>searchSegments(components)</code>"]
  M -->|"No"| O
  N --> O

  O["Remove repeated entries<br/><code>removeDuplicates</code>"] --> P["Dictionary entries"]
```
