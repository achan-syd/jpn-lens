## 02 Japanse Decomposition

## Model

```mermaid
classDiagram
  class LanguageTextRules {
    <<interface>>
    +decompose(text) TextSegment[]
  }
  class KuromojiJapaneseRules {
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
    commonNoun
    properNoun
    pronoun
    number
    suruNoun
    verb
    adjective
    iAdjective
    naAdjective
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

  LanguageTextRules <|.. KuromojiJapaneseRules : implements
  KuromojiJapaneseRules ..> TextSegment : creates
  TextSegment <|-- CompoundSegment : extends
  CompoundSegment o-- TextSegment : components
  TextSegment *-- ReadingPair : readingPairs
  TextSegment --> PartOfSpeech : partOfSpeech
```

A segment is a `CompoundSegment` when it is built from smaller segments. Compound is a shape, not a part of speech, so a compound proper noun is `properNoun` plus `components`. The last component sets the part of speech.

## Part of speech

```
PartOfSpeech
├── noun            (also the fallback for nouns we don't map)
│   ├── commonNoun
│   ├── properNoun
│   ├── pronoun
│   ├── number
│   └── suruNoun
├── verb
├── adjective
│   ├── iAdjective
│   └── naAdjective
├── adverb
├── particle
├── auxiliary
├── prefix
├── adnominal
├── conjunction
├── interjection
├── punctuation
└── other
```
