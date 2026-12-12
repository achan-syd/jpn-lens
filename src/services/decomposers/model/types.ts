/** Broad word types shared by all languages. */
export type PartOfSpeech =
  | 'noun'
  | 'properNoun'
  | 'pronoun'
  | 'verb'
  | 'adjective'
  | 'adverb'
  | 'adnominal'
  | 'conjunction'
  | 'interjection'
  | 'prefix'
  | 'particle'
  | 'auxiliary'
  | 'number'
  | 'punctuation'
  | 'other';

/** A piece of a word and its reading, e.g. 報告 → ほうこく; null for kana like する. */
export type ReadingPair = {
  readonly text: string;
  readonly reading: string | null;
};

/** One word found in a selection. */
export type Word = {
  readonly text: string;
  readonly dictionaryForm: string;
  readonly parts: readonly ReadingPair[];
  readonly partOfSpeech: PartOfSpeech;
};

/** The text rules of one language. Each language provides its own. */
export interface LanguageTextRules {
  /** Split the text into its words, in order. */
  decompose(text: string): Word[];
}
