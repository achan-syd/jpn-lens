import type {ReadingPair} from '../../model/types';
import {containsKanji, isKanji, splitKanjiRuns} from './characters';

/** Katakana letters ァ to ヶ, which have a hiragana twin. */
const KATAKANA_LETTER = /[ァ-ヶ]/g;

/** Hiragana sits 0x60 code points before katakana, e.g. タ → た. */
const KATAKANA_TO_HIRAGANA_OFFSET = 0x60;

/** Split a segment into reading pairs with readings over kanji only, e.g. 報告する → 報告(ほうこく) + する. Takes a katakana reading. */
export function addFurigana(text: string, reading: string): ReadingPair[] {
  if (!containsKanji(text)) return [{text, reading: null}];
  return splitFurigana(text, toHiragana(reading));
}

/** Put each part of the reading over its kanji run. */
function splitFurigana(text: string, reading: string): ReadingPair[] {
  const runs = splitKanjiRuns(text);
  const kanjiReadings = matchKanjiReadings(runs, reading);
  if (!kanjiReadings) return [{text, reading}];

  return runs.map(run =>
    isKanji(run)
      ? {text: run, reading: kanjiReadings.shift() ?? null}
      : {text: run, reading: null},
  );
}

/** Match kana runs literally so what's left over is each kanji run's reading. */
function matchKanjiReadings(runs: string[], reading: string): string[] | null {
  const pattern = runs
    .map(run => (isKanji(run) ? '(.+?)' : escapeRegExp(toHiragana(run))))
    .join('');
  const match = new RegExp(`^${pattern}$`, 'u').exec(reading);
  return match ? match.slice(1) : null;
}

/** Convert katakana to hiragana, e.g. タベル → たべる. */
function toHiragana(text: string): string {
  return text.replace(KATAKANA_LETTER, letter =>
    String.fromCharCode(letter.charCodeAt(0) - KATAKANA_TO_HIRAGANA_OFFSET),
  );
}

/** Make text safe to put inside a regex, e.g. . → \. */
function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
