import type {DictionaryEntry, LanguageSearch} from '../../model/types';
import {lookupWord} from './providers/jmdict/lookupWord';
import {DO_NOT_SEARCH} from './searchConfig';
import {SURU_VERB, type Word} from '@/services/decomposers';

/** The Japanese search, using JMdict. */
export const searchJapaneseTerms: LanguageSearch = {
  async searchTerms(passage: readonly Word[]): Promise<DictionaryEntry[]> {
    // TODO: filter more, e.g. by frequency or length
    const wordsToSearch = passage.filter(isSearchable);
    const entries = await Promise.all(wordsToSearch.map(lookupEntryOf));
    return entries.filter(entry => entry !== null);
  },
};

function isSearchable(word: Word): boolean {
  return !DO_NOT_SEARCH.includes(word.partOfSpeech);
}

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
