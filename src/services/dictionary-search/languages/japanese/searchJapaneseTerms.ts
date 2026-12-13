import type {DictionaryEntry, LanguageSearch} from '../../model/types';
import {lookupWord} from './providers/jmdict/lookupWord';
import {DO_NOT_SEARCH} from './searchConfig';
import {SURU_VERB, isCompoundNoun, type Word} from '@/services/decomposers';

/** The Japanese search, using JMdict. */
export const searchJapaneseTerms: LanguageSearch = {
  searchTerms: searchWords,
};

async function searchWords(words: readonly Word[]): Promise<DictionaryEntry[]> {
  // TODO: filter more, e.g. by frequency or length
  const wordsToSearch = words.filter(isSearchable);
  const entries = await Promise.all(wordsToSearch.map(searchWord));
  return removeDuplicates(entries.flat());
}

function isSearchable(word: Word): boolean {
  return !DO_NOT_SEARCH.includes(word.partOfSpeech);
}

/** The word's entry, then its components' entries if it is a compound. */
async function searchWord(word: Word): Promise<DictionaryEntry[]> {
  const entry = await lookupEntryOf(word);
  const wordEntries = entry === null ? [] : [entry];
  if (!isCompoundNoun(word)) return wordEntries;

  const componentEntries = await searchWords(word.components);
  return [...wordEntries, ...componentEntries];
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

/** Keeps the first entry of each id, in order. */
function removeDuplicates(entries: DictionaryEntry[]): DictionaryEntry[] {
  const firstEntryById = new Map<string, DictionaryEntry>();
  for (const entry of entries) {
    if (!firstEntryById.has(entry.id)) firstEntryById.set(entry.id, entry);
  }
  return [...firstEntryById.values()];
}
