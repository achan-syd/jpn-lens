import type {TextSegment} from '@/services/decomposers';

/** One meaning of a word, with the kind of word it is in that meaning. */
export type Sense = {
  readonly meanings: readonly string[];
  readonly partsOfSpeech: readonly string[];
};

/** A dictionary result for a word; every language shares this shape. */
export type DictionaryEntry = {
  readonly id: string;
  /** The word as written, e.g. 勉強. */
  readonly term: string;
  /** How it's read, e.g. べんきょう; null when written as read. */
  readonly reading: string | null;
  readonly senses: readonly Sense[];
};

/** What each language provides to search its segments. */
export interface LanguageSearch {
  /** The entry of every segment that has one, in order. */
  searchTerms(passage: readonly TextSegment[]): Promise<DictionaryEntry[]>;
}
