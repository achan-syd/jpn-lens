import type {DictionaryEntry, LanguageSearch} from '../../model/types';
import {lookupInflectedWords, lookupWord} from './providers/jmdict/lookupWord';
import {
  countExamples,
  lookupExamples,
} from './providers/tatoeba/lookupExamples';
import {DO_NOT_SEARCH} from './searchConfig';
import {
  SURU_VERB,
  isCompound,
  isKindOf,
  type TextSegment,
} from '@/services/decomposers';

/** The Japanese search: words from JMdict, example sentences from Tatoeba. */
export const searchJapaneseTerms: LanguageSearch = {
  searchTerms: searchSegments,
  lookupExamples,
  countExamples,
};

async function searchSegments(
  segments: readonly TextSegment[],
): Promise<DictionaryEntry[]> {
  // TODO: filter more, e.g. by frequency or length
  const segmentsToSearch = segments.filter(isSearchable);
  const isSingleWord = segments.length === 1;
  const entries = await Promise.all(
    segmentsToSearch.map(segment => searchSegment(segment, isSingleWord)),
  );
  return removeDuplicates(entries.flat());
}

function isSearchable(segment: TextSegment): boolean {
  return !DO_NOT_SEARCH.some(kind => isKindOf(segment.partOfSpeech, kind));
}

/** The segment's entry, then its components' entries if it is a compound. */
async function searchSegment(
  segment: TextSegment,
  isSingleWord: boolean,
): Promise<DictionaryEntry[]> {
  const entry = await lookupEntryOf(segment);
  const inflected = isSingleWord
    ? await lookupInflectedWords(segment.text)
    : [];
  const segmentEntries = [...(entry === null ? [] : [entry]), ...inflected];
  if (!isCompound(segment)) return segmentEntries;

  const componentEntries = await searchSegments(segment.components);
  return [...segmentEntries, ...componentEntries];
}

/** The entry of a segment as written, else of its dictionary form, else of its noun. */
async function lookupEntryOf(
  segment: TextSegment,
): Promise<DictionaryEntry | null> {
  return (
    (await lookupWord(segment.text)) ??
    (await lookupWord(segment.dictionaryForm)) ??
    lookupSuruNoun(segment.dictionaryForm)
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
