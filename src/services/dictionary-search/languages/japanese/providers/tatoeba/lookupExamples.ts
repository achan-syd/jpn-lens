import type {DictionaryEntry, Example} from '../../../../model/types';
import type {ExampleOrder, LookupOptions} from './tatoebaTypes';
import {loadCorpus} from './loadCorpus';

const DEFAULT_LIMIT = 10;
const DEFAULT_ORDER: ExampleOrder = 'shortest';

/** A page of the sentences that use the word, in a stable order. */
export async function lookupExamples(
  entry: DictionaryEntry,
  {
    offset = 0,
    limit = DEFAULT_LIMIT,
    order = DEFAULT_ORDER,
  }: LookupOptions = {},
): Promise<Example[]> {
  const {sentences} = await loadCorpus();
  const numbers = await findSentenceNumbers(entry);
  const direction = order === 'shortest' ? 1 : -1;

  return [...numbers]
    .map(number => sentences[number])
    .filter(sentence => sentence !== undefined)
    .sort(([a], [b]) => direction * (a.length - b.length))
    .slice(offset, offset + limit)
    .map(([text, translation]) => ({text, translation}));
}

export async function countExamples(entry: DictionaryEntry): Promise<number> {
  return (await findSentenceNumbers(entry)).size;
}

async function findSentenceNumbers(
  entry: DictionaryEntry,
): Promise<Set<number>> {
  const {index} = await loadCorpus();
  return new Set(toKeys(entry).flatMap(key => index[key] ?? []));
}

/** The index keys of the word: with its reading, then without. */
function toKeys({term, reading}: DictionaryEntry): string[] {
  return reading === null ? [term] : [`${term}|${reading}`, term];
}
