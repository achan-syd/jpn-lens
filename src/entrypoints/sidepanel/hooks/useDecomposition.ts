import {useEffect, useState} from 'react';
import {
  DECOMPOSED_EVENT,
  type DecompositionResult,
} from '@/config/devServerEvents';
import {LOG_DECOMPOSITION} from '@/config/featureFlags';
import {decompose, type TextSegment} from '@/services/decomposers';

/** The segments in `text`; empty until the dictionary has loaded. */
export function useDecomposition(text: string): TextSegment[] {
  const [segments, setSegments] = useState<TextSegment[]>([]);

  useEffect(() => {
    let isOutdated = false;

    decompose(text)
      .then(newSegments => {
        if (isOutdated) return;
        setSegments(newSegments);
        logDecomposed({text, segments: newSegments});
      })
      .catch(warnDecomposeFailed);

    // A newer text arrived, so ignore this one's result.
    return () => {
      isOutdated = true;
    };
  }, [text]);

  return segments;
}

/** Dev only: the result is printed in the terminal running `pnpm dev`. */
function logDecomposed(result: DecompositionResult): void {
  if (LOG_DECOMPOSITION) import.meta.hot?.send(DECOMPOSED_EVENT, result);
}

function warnDecomposeFailed(error: unknown): void {
  console.warn('jpn-lens: could not decompose the selection', error);
}
