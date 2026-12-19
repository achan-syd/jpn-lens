import type {LanguageID} from '@/services/languages';
import {LANGUAGE_SEARCHES} from './languages/languageSearches';
import type {DictionaryEntry, Example, LookupOptions} from './model/types';

/** A page of the example sentences of the entry's word, in the language's corpus. */
export async function lookupExamples(
  entry: DictionaryEntry,
  language: LanguageID,
  options?: LookupOptions,
): Promise<Example[]> {
  const search = LANGUAGE_SEARCHES[language];
  return search === undefined ? [] : search.lookupExamples(entry, options);
}

export async function countExamples(
  entry: DictionaryEntry,
  language: LanguageID,
): Promise<number> {
  const search = LANGUAGE_SEARCHES[language];
  return search === undefined ? 0 : search.countExamples(entry);
}
