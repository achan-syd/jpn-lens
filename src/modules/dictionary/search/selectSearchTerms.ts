import {containsKanji, type Word} from '@/modules/decomposer';

/** Which spellings to search for: each word with kanji, once. */
export function selectSearchTerms(words: readonly Word[]): string[] {
  const terms = words.map(word => word.dictionaryForm).filter(containsKanji);
  return [...new Set(terms)];
}
