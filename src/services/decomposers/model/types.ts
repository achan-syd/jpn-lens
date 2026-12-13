/** Broad word types shared by all languages. */
export type PartOfSpeech =
  | 'noun'
  | 'compoundNoun'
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
  readonly readingPairs: readonly ReadingPair[];
  readonly partOfSpeech: PartOfSpeech;
};

/** A word made of several words, e.g. 総合情報サイト; a component can be a compound too. */
export type CompoundNoun = Word & {
  readonly partOfSpeech: 'compoundNoun';
  readonly components: readonly Word[];
};

/** The text rules of one language. Each language provides its own. */
export interface LanguageTextRules {
  /** Split the text into its words, in order. */
  decompose(text: string): Word[];
}
