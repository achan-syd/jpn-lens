import {useEffect, useState} from 'react';
import {
  DECOMPOSED_EVENT,
  type DecompositionResult,
} from '@/config/devServerEvents';
import {LOG_DECOMPOSITION} from '@/config/featureFlags';
import {decompose, type Word} from '@/services/decomposers';

/** The words in `text`; empty until the dictionary has loaded. */
export function useDecomposition(text: string): Word[] {
  const [words, setWords] = useState<Word[]>([]);

  useEffect(() => {
    let isOutdated = false;

    decompose(text)
      .then(newWords => {
        if (isOutdated) return;
        setWords(newWords);
        logDecomposed({text, words: newWords});
      })
      .catch(warnDecomposeFailed);

    // A newer text arrived, so ignore this one's result.
    return () => {
      isOutdated = true;
    };
  }, [text]);

  return words;
}

/** Dev only: the result is printed in the terminal running `pnpm dev`. */
function logDecomposed(result: DecompositionResult): void {
  if (LOG_DECOMPOSITION) import.meta.hot?.send(DECOMPOSED_EVENT, result);
}

function warnDecomposeFailed(error: unknown): void {
  console.warn('jpn-lens: could not decompose the selection', error);
}
