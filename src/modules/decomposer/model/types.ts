import type {LanguageID} from '@/shared/languages';

/** A selection that has text in it: a single word, or a longer passage. */
export type SelectionSize = 'word' | 'passage';

/** How a selection should be handled. Works for any language. */
export type SelectionKind = 'empty' | SelectionSize;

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
  readonly partOfSpeech: PartOfSpeech;
};

/** The text rules of one language. Each language provides its own. */
export interface LanguageTextRules {
  readonly language: LanguageID;

  /** Is any of the text written in this language's script? */
  isWrittenIn(text: string): boolean;

  /** Is this one word, or a longer passage? Gets trimmed, non-empty text. */
  classify(text: string): SelectionSize;

  /** Split the text into its words, in order. */
  decompose(text: string): Word[];
}
