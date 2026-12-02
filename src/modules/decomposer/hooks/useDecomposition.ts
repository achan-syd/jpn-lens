import {useEffect, useState} from 'react';
import {loadJapaneseRules} from '../languages/japanese/loadJapaneseRules';
import type {LanguageTextRules, Word} from '../model/types';

let japaneseRulesPromise: Promise<LanguageTextRules> | undefined;

/** The words in `text`; empty until the dictionary has loaded. */
export function useDecomposition(text: string): Word[] {
  const [words, setWords] = useState<Word[]>([]);

  useEffect(() => {
    let isOutdated = false;

    decompose(text)
      .then(newWords => {
        if (!isOutdated) setWords(newWords);
      })
      .catch(warnDecomposeFailed);

    // A newer text arrived, so ignore this one's result.
    return () => {
      isOutdated = true;
    };
  }, [text]);

  return words;
}

async function decompose(text: string): Promise<Word[]> {
  const rules = await getJapaneseRules();
  return rules.decompose(text);
}

/** Load the dictionary on first use, then reuse it. */
function getJapaneseRules(): Promise<LanguageTextRules> {
  japaneseRulesPromise ??= loadJapaneseRules();
  return japaneseRulesPromise;
}

function warnDecomposeFailed(error: unknown): void {
  console.warn('jpn-lens: could not decompose the selection', error);
}
