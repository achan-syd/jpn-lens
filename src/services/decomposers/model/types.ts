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

/** One segment found in a selection. */
export type TextSegment = {
  readonly text: string;
  readonly dictionaryForm: string;
  readonly readingPairs: readonly ReadingPair[];
  readonly partOfSpeech: PartOfSpeech;
};

/** A segment made of several segments, e.g. 総合情報サイト; a component can be a compound too. */
export type CompoundNoun = TextSegment & {
  readonly partOfSpeech: 'compoundNoun';
  readonly components: readonly TextSegment[];
};

/** The text rules of one language. Each language provides its own. */
export interface LanguageTextRules {
  /** Split the text into its segments, in order. */
  decompose(text: string): TextSegment[];
}
