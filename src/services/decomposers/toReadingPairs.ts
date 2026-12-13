import type {ReadingPair, TextSegment} from './model/types';

export function toReadingPairs(
  segments: readonly TextSegment[],
): ReadingPair[] {
  return segments.flatMap(segment => segment.readingPairs);
}
