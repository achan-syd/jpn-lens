import type {CompoundNoun, TextSegment} from './model/types';

/** Is the segment a compound noun, so it has components? */
export function isCompoundNoun(segment: TextSegment): segment is CompoundNoun {
  return segment.partOfSpeech === 'compoundNoun';
}
