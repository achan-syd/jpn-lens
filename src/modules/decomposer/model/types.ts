import type {LanguageID} from '@/shared/languages';

/** A selection that has text in it: a single word, or a longer passage. */
export type SelectionSize = 'word' | 'passage';

/** How a selection should be handled. Works for any language. */
export type SelectionKind = 'empty' | SelectionSize;

/** The text rules of one language. Each language provides its own. */
export interface LanguageTextRules {
  readonly language: LanguageID;

  /** Is any of the text written in this language's script? */
  isWrittenIn(text: string): boolean;

  /** Is this one word, or a longer passage? Gets trimmed, non-empty text. */
  classify(text: string): SelectionSize;
}
