import {useEffect, useState} from 'react';
import {decompose, type Word} from '@/services/decomposers';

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

function warnDecomposeFailed(error: unknown): void {
  console.warn('jpn-lens: could not decompose the selection', error);
}
