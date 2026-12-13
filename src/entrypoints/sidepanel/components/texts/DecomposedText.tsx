import type {Word} from '@/services/decomposers';
import {ReadingText} from './ReadingText';

type DecomposedTextProperties = {
  words: Word[];
};

/** The selection's words, with readings above kanji. */
export function DecomposedText({words}: DecomposedTextProperties) {
  return (
    <ReadingText readingPairs={words.flatMap(word => word.readingPairs)} />
  );
}
