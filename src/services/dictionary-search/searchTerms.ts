import type {TextSegment} from '@/services/decomposers';
import type {LanguageID} from '@/services/languages';
import {searchJapaneseTerms} from './languages/japanese/searchJapaneseTerms';
import type {DictionaryEntry, LanguageSearch} from './model/types';

const SEARCHES: Partial<Record<LanguageID, LanguageSearch>> = {
  ja: searchJapaneseTerms,
};

/** The entries of the passage, searched with the language's own dictionary. */
export async function searchTerms(
  passage: readonly TextSegment[],
  language: LanguageID,
): Promise<DictionaryEntry[]> {
  const search = SEARCHES[language];
  return search === undefined ? [] : search.searchTerms(passage);
}
