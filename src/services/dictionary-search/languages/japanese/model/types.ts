import type {DictionaryEntry} from '../../../model/types';

/** The JLPT levels, from N5 (easiest) to N1. */
export type JlptLevel = 1 | 2 | 3 | 4 | 5;

/** A dictionary entry with what only Japanese has. */
export type JapaneseEntry = DictionaryEntry & {
  /** The JLPT level of the word; null if it's in no list. */
  readonly jlptLevel: JlptLevel | null;
};
