import type {TextSegment} from '@/services/decomposers';
import type {LanguageID} from '@/services/languages';
import {LANGUAGE_SEARCHES} from './languages/languageSearches';
import type {DictionaryEntry} from './model/types';

/** The entries of the passage, searched with the language's own dictionary. */
export async function searchTerms(
  passage: readonly TextSegment[],
  language: LanguageID,
): Promise<DictionaryEntry[]> {
  const search = LANGUAGE_SEARCHES[language];
  return search === undefined ? [] : search.searchTerms(passage);
}
