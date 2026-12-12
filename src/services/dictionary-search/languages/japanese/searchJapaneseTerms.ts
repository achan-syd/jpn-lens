import type {DictionaryEntry, LanguageSearch} from '../../model/types';
import {lookupWord} from './providers/jmdict/lookupWord';
import {SURU_VERB, type Word} from '@/services/decomposers';

/** The Japanese search, using JMdict. */
export const searchJapaneseTerms: LanguageSearch = {
  async searchTerms(passage: readonly Word[]): Promise<DictionaryEntry[]> {
    // TODO: choose which words to search; for now, all of them
    const entries = await Promise.all(passage.map(lookupEntryOf));
    return entries.filter(entry => entry !== null);
  },
};

/** The entry of a word as written, else of its dictionary form, else of its noun. */
async function lookupEntryOf(word: Word): Promise<DictionaryEntry | null> {
  return (
    (await lookupWord(word.text)) ??
    (await lookupWord(word.dictionaryForm)) ??
    lookupSuruNoun(word.dictionaryForm)
  );
}

/** The entry of the noun before する: 決定する is listed in JMdict as 決定. */
async function lookupSuruNoun(
  dictionaryForm: string,
): Promise<DictionaryEntry | null> {
  if (!dictionaryForm.endsWith(SURU_VERB)) return null;
  return lookupWord(dictionaryForm.slice(0, -SURU_VERB.length));
}
