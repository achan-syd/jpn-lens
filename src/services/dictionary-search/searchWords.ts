import type {Word} from '@/services/decomposers';
import type {LanguageID} from '@/services/languages';
import {searchJapanese} from './languages/japanese/searchJapanese';
import type {DictionaryEntry, LanguageSearch} from './model/types';

const SEARCHES: Partial<Record<LanguageID, LanguageSearch>> = {
  ja: searchJapanese,
};

/** The entries of the words, searched with the language's own dictionary. */
export async function searchWords(
  words: readonly Word[],
  language: LanguageID,
): Promise<DictionaryEntry[]> {
  const search = SEARCHES[language];
  return search === undefined ? [] : search.searchWords(words);
}
