import type {JapaneseEntry} from '../../model/types';
import type {Example} from '../../../../model/types';
import type {JmdictExample, JmdictWord} from './jmdictTypes';
import {matchLevels} from '../jlpt/matchLevels';
import {ONLY_HIRAGANA} from '@/services/decomposers';
import {ADJECTIVE_TAG, VERB_TAG} from './tags';
import {loadDictionary} from './loadDictionary';

const ALL_KANJI = '*';

/** The JMdict entry for a word, or null; prefers a common entry. */
export async function lookupWord(word: string): Promise<JapaneseEntry | null> {
  const {words} = await loadDictionary();
  // All entries with this word as a kanji or kana spelling
  const candidates = words.filter(candidate => isSpelledAs(candidate, word));
  // Several can match (e.g. する), so take a common one first
  const entry = candidates.find(isCommon) ?? candidates[0];
  return entry === undefined ? null : toEntry(entry, word);
}

export async function lookupInflectedWords(
  stem: string,
): Promise<JapaneseEntry[]> {
  const {words} = await loadDictionary();
  const inflectedWords = words.filter(
    word => isInflecting(word) && findInflectedSpelling(word, stem),
  );
  return Promise.all(
    inflectedWords.map(word =>
      toEntry(word, findInflectedSpelling(word, stem)!),
    ),
  );
}

function findInflectedSpelling(
  entry: JmdictWord,
  stem: string,
): string | undefined {
  const spelling = entry.kanji.find(
    kanji => kanji.common && extendsStem(kanji.text, stem),
  );
  return spelling?.text;
}

function extendsStem(spelling: string, stem: string): boolean {
  const ending = spelling.slice(stem.length);
  return spelling.startsWith(stem) && ONLY_HIRAGANA.test(ending);
}

function isInflecting(entry: JmdictWord): boolean {
  const tags = entry.sense.flatMap(sense => sense.partOfSpeech);
  return tags.some(tag => tag.startsWith(VERB_TAG) || tag === ADJECTIVE_TAG);
}

function isSpelledAs(entry: JmdictWord, word: string): boolean {
  return toSpellings(entry).some(spelling => spelling.text === word);
}

function isCommon(entry: JmdictWord): boolean {
  return toSpellings(entry).some(spelling => spelling.common);
}

/** Is this spelling common, not just another spelling of the entry? */
function isWordCommon(entry: JmdictWord, word: string): boolean {
  return toSpellings(entry).some(
    spelling => spelling.text === word && spelling.common,
  );
}

function toSpellings(entry: JmdictWord) {
  return [...entry.kanji, ...entry.kana];
}

async function toEntry(
  entry: JmdictWord,
  word: string,
): Promise<JapaneseEntry> {
  const reading = findReading(entry, word);
  return {
    id: entry.id,
    term: word,
    reading: reading === word ? null : reading,
    senses: entry.sense.map(sense => ({
      meanings: sense.gloss.map(gloss => gloss.text),
      partsOfSpeech: sense.partOfSpeech,
      examples: sense.examples.flatMap(toExample),
    })),
    isCommon: isWordCommon(entry, word),
    jlptLevel: await matchLevels(word, reading),
  };
}

/** The kana that reads this spelling; a kana word reads as itself. */
function findReading(entry: JmdictWord, word: string): string {
  if (entry.kana.some(reading => reading.text === word)) return word;
  const kana = entry.kana.find(
    reading =>
      reading.appliesToKanji.includes(ALL_KANJI) ||
      reading.appliesToKanji.includes(word),
  );
  return kana?.text ?? word;
}

/** The Japanese sentence with its English translation; none if either is missing. */
function toExample({sentences}: JmdictExample): Example[] {
  const japanese = sentences.find(sentence => sentence.lang === 'jpn');
  const english = sentences.find(sentence => sentence.lang === 'eng');
  if (!japanese || !english) return [];
  return [{text: japanese.text, translation: english.text}];
}
