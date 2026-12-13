import type {CompoundNoun, Word} from './model/types';

/** Is the word a compound noun, so it has components? */
export function isCompoundNoun(word: Word): word is CompoundNoun {
  return word.partOfSpeech === 'compoundNoun';
}
