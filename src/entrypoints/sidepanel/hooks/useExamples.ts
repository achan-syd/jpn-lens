import {useEffect, useState} from 'react';
import {
  countExamples,
  lookupExamples,
  type DictionaryEntry,
  type Example,
} from '@/services/dictionary-search';
import type {LanguageID} from '@/services/languages';

const PAGE_SIZE = 10;
const NO_EXAMPLES: readonly Example[] = [];

type ExampleCard = {
  examples: readonly Example[];
  pageCount: number;
  isLoading: boolean;
};

/** A result with the request it answers, to tell if it is still the current one. */
type LoadedPage = {
  entry: DictionaryEntry;
  language: LanguageID;
  page: number;
  examples: readonly Example[];
};

type LoadedTotal = {
  entry: DictionaryEntry;
  language: LanguageID;
  total: number;
};

/** One page of the entry's example sentences, counting pages from 1. */
export function useExamples(
  entry: DictionaryEntry,
  language: LanguageID | null,
  page: number,
): ExampleCard {
  const examples = useExamplePage(entry, language, Math.max(1, page));
  const total = useExampleTotal(entry, language);

  return {
    examples: examples ?? NO_EXAMPLES,
    pageCount: Math.ceil(total / PAGE_SIZE),
    isLoading: language !== null && examples === null,
  };
}

/** The examples of one page; null until they are found. */
function useExamplePage(
  entry: DictionaryEntry,
  language: LanguageID | null,
  page: number,
): readonly Example[] | null {
  const [loaded, setLoaded] = useState<LoadedPage | null>(null);

  useEffect(() => {
    if (language === null) return;
    let isOutdated = false;
    const options = {offset: (page - 1) * PAGE_SIZE, limit: PAGE_SIZE};
    const save = (examples: readonly Example[]) => {
      if (!isOutdated) setLoaded({entry, language, page, examples});
    };

    lookupExamples(entry, language, options)
      .then(save)
      .catch(error => {
        warnLookupFailed(error);
        save(NO_EXAMPLES);
      });

    return () => {
      isOutdated = true;
    };
  }, [entry, language, page]);

  const isCurrent =
    loaded?.entry === entry &&
    loaded.language === language &&
    loaded.page === page;
  return isCurrent ? loaded.examples : null;
}

/** How many examples the word has in all; 0 until counted. */
function useExampleTotal(
  entry: DictionaryEntry,
  language: LanguageID | null,
): number {
  const [loaded, setLoaded] = useState<LoadedTotal | null>(null);

  useEffect(() => {
    if (language === null) return;
    let isOutdated = false;
    const save = (total: number) => {
      if (!isOutdated) setLoaded({entry, language, total});
    };

    countExamples(entry, language)
      .then(save)
      .catch(error => {
        warnLookupFailed(error);
        save(0);
      });

    return () => {
      isOutdated = true;
    };
  }, [entry, language]);

  const isCurrent = loaded?.entry === entry && loaded.language === language;
  return isCurrent ? loaded.total : 0;
}

function warnLookupFailed(error: unknown): void {
  console.warn('jpn-lens: could not find the example sentences', error);
}
