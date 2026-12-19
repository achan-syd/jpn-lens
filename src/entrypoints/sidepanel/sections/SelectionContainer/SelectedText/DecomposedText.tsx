import type {TextSegment} from '@/services/decomposers';
import {ReadingText} from '@/entrypoints/sidepanel/ui/ReadingText/ReadingText';

type DecomposedTextProperties = {
  segments: TextSegment[];
};

/** The selection's segments, with readings above kanji. */
export function DecomposedText({segments}: DecomposedTextProperties) {
  return (
    <ReadingText
      readingPairs={segments.flatMap(segment => segment.readingPairs)}
    />
  );
}
