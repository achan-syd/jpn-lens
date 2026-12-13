import {useEffect, useState} from 'react';
import {decompose, type TextSegment} from '@/services/decomposers';

type Decomposition = {
  readonly text: string;
  readonly segments: TextSegment[];
};

const NO_SEGMENTS: TextSegment[] = [];

/** The segments in `text`; empty until its own result has arrived. */
export function useDecomposition(text: string): TextSegment[] {
  const [decomposition, setDecomposition] = useState<Decomposition | null>(
    null,
  );

  useEffect(() => {
    let isOutdated = false;

    decompose(text)
      .then(segments => {
        if (!isOutdated) setDecomposition({text, segments});
      })
      .catch(warnDecomposeFailed);

    // A newer text arrived, so ignore this one's result.
    return () => {
      isOutdated = true;
    };
  }, [text]);

  // The last result may belong to an earlier text
  return decomposition?.text === text ? decomposition.segments : NO_SEGMENTS;
}

function warnDecomposeFailed(error: unknown): void {
  console.warn('jpn-lens: could not decompose the selection', error);
}
