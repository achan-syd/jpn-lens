import type {TextSegment} from './model/types';

export function recompose(segments: readonly TextSegment[]): string {
  return segments.map(segment => segment.text).join('');
}
