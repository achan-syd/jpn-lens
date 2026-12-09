import type {Word} from '@/modules/decomposer';
import type {DictionaryEntry} from './model/types';
import {loadJmdict} from './providers/jmdict';
import {createJmdictSearch, type JmdictSearch} from './search/searchJmdict';
import {selectSearchTerms} from './search/selectSearchTerms';

let searchPromise: Promise<JmdictSearch> | undefined;

/** The dictionary entries for the words, in reading order. */
export async function lookUpWords(
  words: readonly Word[],
): Promise<DictionaryEntry[]> {
  const search = await loadSearch();
  return selectSearchTerms(words).flatMap(search);
}

/** Load the dictionary on first use, then reuse it. */
function loadSearch(): Promise<JmdictSearch> {
  searchPromise ??= loadJmdict()
    .then(createJmdictSearch)
    .catch((error: unknown) => {
      searchPromise = undefined; // allow a retry
      throw error;
    });
  return searchPromise;
}
