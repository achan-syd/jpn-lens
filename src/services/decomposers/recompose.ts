import type {Word} from './model/types';

/** Rebuild the text from its words. */
export function recompose(words: readonly Word[]): string {
  return words.map(word => word.text).join('');
}
