import {useEffect, useState} from 'react';
import type {TextSegment} from '@/services/decomposers';
import {searchTerms, type DictionaryEntry} from '@/services/dictionary-search';
import type {LanguageID} from '@/services/languages';

const NO_ENTRIES: readonly DictionaryEntry[] = [];

/** The dictionary entries of the passage; empty until the search is done. */
export function useTermSearch(
  passage: readonly TextSegment[],
  language: LanguageID | null,
): readonly DictionaryEntry[] {
  const [entries, setEntries] = useState(NO_ENTRIES);

  useEffect(() => {
    let isOutdated = false;

    searchPassage(passage, language)
      .then(newEntries => {
        if (!isOutdated) setEntries(newEntries);
      })
      .catch(warnSearchFailed);

    // A newer passage arrived, so ignore this one's result.
    return () => {
      isOutdated = true;
    };
  }, [passage, language]);

  return entries;
}

/** No entries for a passage in an unknown language. */
async function searchPassage(
  passage: readonly TextSegment[],
  language: LanguageID | null,
): Promise<readonly DictionaryEntry[]> {
  return language === null ? NO_ENTRIES : searchTerms(passage, language);
}

function warnSearchFailed(error: unknown): void {
  console.warn('jpn-lens: could not search the terms', error);
}
