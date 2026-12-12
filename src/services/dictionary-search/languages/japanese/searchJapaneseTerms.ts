import type {DictionaryEntry, LanguageSearch} from '../../model/types';
import {lookupWord} from './providers/jmdict/lookupWord';
import type {Word} from '@/services/decomposers';

/** The Japanese search, using JMdict. */
export const searchJapaneseTerms: LanguageSearch = {
  async searchTerms(passage: readonly Word[]): Promise<DictionaryEntry[]> {
    // TODO: choose which words to search; for now, all of them
    const entries = await Promise.all(
      passage.map(word => lookupWord(word.dictionaryForm)),
    );
    return entries.filter(entry => entry !== null);
  },
};
