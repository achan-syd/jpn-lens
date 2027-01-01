/** Hiragana, katakana and kanji. */
const JAPANESE_SCRIPT =
  /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u;

/** Kanji, e.g. 本 or 食. */
const KANJI = /\p{Script=Han}/u;

/** Text made only of kanji, e.g. 報告. */
const ONLY_KANJI = /^\p{Script=Han}+$/u;

/** Text made only of hiragana, e.g. ぐ. */
export const ONLY_HIRAGANA = /^\p{Script=Hiragana}+$/u;

/** Runs of kanji, or runs of anything else. */
const KANJI_OR_OTHER_RUNS = /\p{Script=Han}+|[^\p{Script=Han}]+/gu;

/** Does the text contain any Japanese characters? */
export function containsJapanese(text: string): boolean {
  return JAPANESE_SCRIPT.test(text);
}

/** Does the text contain any kanji? */
export function containsKanji(text: string): boolean {
  return KANJI.test(text);
}

/** Is the text only kanji? */
export function isKanji(text: string): boolean {
  return ONLY_KANJI.test(text);
}

/** Split into kanji and non-kanji runs, e.g. 取り消し → 取, り, 消, し. */
export function splitKanjiRuns(text: string): string[] {
  return text.match(KANJI_OR_OTHER_RUNS) ?? [text];
}
