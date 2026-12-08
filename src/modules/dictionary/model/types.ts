/** One meaning of a word, with its synonyms. */
export type Sense = {
  readonly partsOfSpeech: readonly string[];
  readonly meanings: readonly string[];
};

/** A JMdict entry, trimmed to what the UI shows. */
export type DictionaryEntry = {
  readonly id: string;
  readonly word: string;
  readonly reading: string;
  readonly senses: readonly Sense[];
};
