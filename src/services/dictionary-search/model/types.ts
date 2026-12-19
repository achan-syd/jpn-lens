import type {TextSegment} from '@/services/decomposers';

/** A sentence that uses the word, with its English translation. */
export type Example = {
  readonly text: string;
  readonly translation: string;
};

/** One meaning of a word, with the kind of word it is in that meaning. */
export type Sense = {
  readonly meanings: readonly string[];
  readonly partsOfSpeech: readonly string[];
  readonly examples: readonly Example[];
};

/** A dictionary result for a word; every language shares this shape. */
export type DictionaryEntry = {
  readonly id: string;
  /** The word as written, e.g. 勉強. */
  readonly term: string;
  /** How it's read, e.g. べんきょう; null when written as read. */
  readonly reading: string | null;
  /** Marked as common in the dictionary. */
  readonly isCommon: boolean;
  readonly senses: readonly Sense[];
};

export type ExampleOrder = 'shortest' | 'longest';

export type LookupOptions = {
  readonly offset?: number;
  readonly limit?: number;
  readonly order?: ExampleOrder;
};

/** What each language provides to search its segments. */
export interface LanguageSearch {
  /** The entry of every segment that has one, in order. */
  searchTerms(passage: readonly TextSegment[]): Promise<DictionaryEntry[]>;
  lookupExamples(
    entry: DictionaryEntry,
    options?: LookupOptions,
  ): Promise<Example[]>;
  countExamples(entry: DictionaryEntry): Promise<number>;
}
