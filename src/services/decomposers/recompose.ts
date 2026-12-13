import type {TextSegment} from './model/types';

/** Rebuild the text from its segments. */
export function recompose(segments: readonly TextSegment[]): string {
  return segments.map(segment => segment.text).join('');
}
