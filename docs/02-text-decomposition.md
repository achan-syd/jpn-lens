## 02 Japanse Decomposition

## Text Decomposition Model

```mermaid
classDiagram
  class LanguageTextRules {
    <<interface>>
    +decompose(text) TextSegment[]
  }
  class SudachiJapaneseRules {
    -tokenizer JapaneseTokenizer
    +decompose(text) TextSegment[]
  }
  class TextSegment {
    +text string
    +dictionaryForm string
    +readingPairs ReadingPair[]
    +partOfSpeech PartOfSpeech
  }
  class CompoundSegment {
    +components TextSegment[]
  }
  class ReadingPair {
    +text string
    +reading string | null
  }
  class PartOfSpeech {
    <<enumeration>>
    noun
    noun.common
    noun.proper
    noun.pronoun
    noun.number
    noun.suru
    verb
    adjective
    adjective.i
    adjective.na
    adverb
    particle
    auxiliary
    prefix
    adnominal
    conjunction
    interjection
    punctuation
    other
  }

  LanguageTextRules <|.. SudachiJapaneseRules : implements
  SudachiJapaneseRules ..> TextSegment : creates
  TextSegment <|-- CompoundSegment : extends
  CompoundSegment o-- TextSegment : components
  TextSegment *-- ReadingPair : readingPairs
  TextSegment --> PartOfSpeech : partOfSpeech
```

A segment is a `CompoundSegment` when it is built from smaller segments. Compound is a shape, not a part of speech, so a compound proper noun is `properNoun` plus `components`. The last component sets the part of speech.

## Part of speech

A part of speech is a plain string. A more specific kind is written as `parent.kind`, e.g. `noun.common` or `adjective.na`. A bare `noun` is also valid, for nouns that fit no kind.

```
PartOfSpeech
├── noun                (名詞)
│   ├── noun.common     (名詞 普通名詞)
│   ├── noun.proper     (名詞 固有名詞)
│   ├── noun.pronoun    (代名詞)
│   ├── noun.number     (名詞 数詞)
│   └── noun.suru       (名詞 普通名詞 サ変可能)
├── verb                (動詞)
├── adjective
│   ├── adjective.i     (形容詞)
│   └── adjective.na    (形状詞)
├── adverb              (副詞)
├── particle            (助詞)
├── auxiliary           (助動詞, 形状詞 助動詞語幹)
├── prefix              (接頭辞)
├── adnominal           (連体詞)
├── conjunction         (接続詞)
├── interjection        (感動詞)
├── punctuation         (補助記号, 記号)
└── other               (anything unmapped)
```

## Example

```
東京の友達と静かな図書館で新しい総合情報サイトを調べた。
```

`decompose` returns one `TextSegment` per word, in order. The compound 総合情報サイト carries its `components`.

```json
[
  {
    "text": "東京",
    "dictionaryForm": "東京",
    "readingPairs": [{"text": "東京", "reading": "とうきょう"}],
    "partOfSpeech": "noun.proper"
  },
  {
    "text": "の",
    "dictionaryForm": "の",
    "readingPairs": [{"text": "の", "reading": null}],
    "partOfSpeech": "particle"
  },
  {
    "text": "友達",
    "dictionaryForm": "友達",
    "readingPairs": [{"text": "友達", "reading": "ともだち"}],
    "partOfSpeech": "noun.common"
  },
  {
    "text": "と",
    "dictionaryForm": "と",
    "readingPairs": [{"text": "と", "reading": null}],
    "partOfSpeech": "particle"
  },
  {
    "text": "静かな",
    "dictionaryForm": "静か",
    "readingPairs": [
      {"text": "静", "reading": "しず"},
      {"text": "かな", "reading": null}
    ],
    "partOfSpeech": "adjective.na"
  },
  {
    "text": "図書館",
    "dictionaryForm": "図書館",
    "readingPairs": [{"text": "図書館", "reading": "としょかん"}],
    "partOfSpeech": "noun.common"
  },
  {
    "text": "で",
    "dictionaryForm": "で",
    "readingPairs": [{"text": "で", "reading": null}],
    "partOfSpeech": "particle"
  },
  {
    "text": "新しい",
    "dictionaryForm": "新しい",
    "readingPairs": [
      {"text": "新", "reading": "あたら"},
      {"text": "しい", "reading": null}
    ],
    "partOfSpeech": "adjective.i"
  },
  {
    "text": "総合情報サイト",
    "dictionaryForm": "総合情報サイト",
    "readingPairs": [
      {"text": "総合", "reading": "そうごう"},
      {"text": "情報", "reading": "じょうほう"},
      {"text": "サイト", "reading": null}
    ],
    "partOfSpeech": "noun.common",
    "components": [
      {
        "text": "総合",
        "dictionaryForm": "総合",
        "readingPairs": [{"text": "総合", "reading": "そうごう"}],
        "partOfSpeech": "noun.suru"
      },
      {
        "text": "情報",
        "dictionaryForm": "情報",
        "readingPairs": [{"text": "情報", "reading": "じょうほう"}],
        "partOfSpeech": "noun.common"
      },
      {
        "text": "サイト",
        "dictionaryForm": "サイト",
        "readingPairs": [{"text": "サイト", "reading": null}],
        "partOfSpeech": "noun.common"
      }
    ]
  },
  {
    "text": "を",
    "dictionaryForm": "を",
    "readingPairs": [{"text": "を", "reading": null}],
    "partOfSpeech": "particle"
  },
  {
    "text": "調べた",
    "dictionaryForm": "調べる",
    "readingPairs": [
      {"text": "調", "reading": "しら"},
      {"text": "べた", "reading": null}
    ],
    "partOfSpeech": "verb"
  },
  {
    "text": "。",
    "dictionaryForm": "。",
    "readingPairs": [{"text": "。", "reading": null}],
    "partOfSpeech": "punctuation"
  }
]
```

The same result as a tree:

```mermaid
flowchart LR
  T["東京の友達と静かな図書館で<br/>新しい総合情報サイトを調べた。"]
  T --> S1["東京<br/>noun.proper"]
  T --> S2["の<br/>particle"]
  T --> S3["友達<br/>noun.common"]
  T --> S4["と<br/>particle"]
  T --> S5["静かな<br/>adjective.na"]
  T --> S6["図書館<br/>noun.common"]
  T --> S7["で<br/>particle"]
  T --> S8["新しい<br/>adjective.i"]
  T --> S9["総合情報サイト<br/>noun.common"]
  S9 --> C1["総合<br/>noun.suru"]
  S9 --> C2["情報<br/>noun.common"]
  S9 --> C3["サイト<br/>noun.common"]
  T --> S10["を<br/>particle"]
  T --> S11["調べた<br/>verb"]
  T --> S12["。<br/>punctuation"]
```
