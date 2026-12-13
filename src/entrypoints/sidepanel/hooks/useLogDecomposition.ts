import {useEffect} from 'react';
import {DECOMPOSED_EVENT} from '@/config/devServerEvents';
import {LOG_DECOMPOSITION} from '@/config/featureFlags';
import {recompose, type TextSegment} from '@/services/decomposers';

/** Dev only: prints the segments in the terminal running `pnpm dev`. */
export function useLogDecomposition(segments: readonly TextSegment[]): void {
  useEffect(() => {
    if (!LOG_DECOMPOSITION || segments.length === 0) return;
    import.meta.hot?.send(DECOMPOSED_EVENT, {
      text: recompose(segments),
      segments,
    });
  }, [segments]);
}
