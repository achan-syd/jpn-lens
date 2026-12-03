/** Broad word types shared by all languages. */
export type PartOfSpeech =
  | 'noun'
  | 'pronoun'
  | 'verb'
  | 'adjective'
  | 'adverb'
  | 'particle'
  | 'auxiliary'
  | 'number'
  | 'punctuation'
  | 'other';

/** One word found in a selection. */
export type Word = {
  readonly text: string;
  readonly dictionaryForm: string;
  /** How it's pronounced, e.g. たべました; null when the text already shows it. */
  readonly reading: string | null;
  readonly partOfSpeech: PartOfSpeech;
};

/** The text rules of one language. Each language provides its own. */
export interface LanguageTextRules {
  /** Split the text into its words, in order. */
  decompose(text: string): Word[];
}
