import type {DictionaryEntry} from '../../../model/types';

/** A dictionary entry with what only Japanese has. */
export type JapaneseEntry = DictionaryEntry & {
  /** Marked as a common word in JMdict. */
  readonly isCommon: boolean;
};
