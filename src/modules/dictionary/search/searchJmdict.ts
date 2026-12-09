import type {DictionaryEntry} from '../model/types';
import type {Jmdict, JmdictWord} from '../providers/jmdict';

/** Marks a reading or sense that applies to every spelling. */
const ANY_SPELLING = '*';

export type JmdictSearch = (term: string) => DictionaryEntry[];

/** Index the dictionary by kanji spelling, and return a search over it. */
export function createJmdictSearch({tags, words}: Jmdict): JmdictSearch {
  const index = indexBySpelling(words);

  return term => {
    // JMdict lists 勉強, not 勉強する
    const spelling = index.has(term) ? term : term.replace(/する$/, '');
    const matches = index.get(spelling) ?? [];
    return matches.map(match => toEntry(match, {spelling, tags}));
  };
}

function indexBySpelling(
  words: readonly JmdictWord[],
): Map<string, JmdictWord[]> {
  const index = new Map<string, JmdictWord[]>();
  for (const word of words) {
    for (const {text} of word.kanji) {
      const matches = index.get(text);
      if (matches) matches.push(word);
      else index.set(text, [word]);
    }
  }
  return index;
}

type EntryContext = {
  readonly spelling: string;
  readonly tags: Jmdict['tags'];
};

/** Convert a JMdict word into our data structure. */
function toEntry(
  word: JmdictWord,
  {spelling, tags}: EntryContext,
): DictionaryEntry {
  const applies = (item: {readonly appliesToKanji: readonly string[]}) =>
    item.appliesToKanji.includes(ANY_SPELLING) ||
    item.appliesToKanji.includes(spelling);

  return {
    id: word.id,
    word: spelling,
    reading: word.kana.find(applies)?.text ?? '',
    senses: word.sense.filter(applies).map(sense => ({
      partsOfSpeech: sense.partOfSpeech.map(code => tags[code] ?? code),
      meanings: sense.gloss.map(gloss => gloss.text),
    })),
  };
}
