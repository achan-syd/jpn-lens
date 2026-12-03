/** Hiragana, katakana and kanji. */
const JAPANESE_SCRIPT =
  /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u;

/** Kanji, e.g. 本 or 食. */
const KANJI = /\p{Script=Han}/u;

/** Katakana letters ァ to ヶ, which have a hiragana twin. */
const KATAKANA_LETTER = /[ァ-ヶ]/g;

/** Hiragana sits 0x60 code points before katakana, e.g. タ → た. */
const KATAKANA_TO_HIRAGANA_OFFSET = 0x60;

/** Convert katakana to hiragana, e.g. タベル → たべる. */
export function toHiragana(text: string): string {
  return text.replace(KATAKANA_LETTER, letter =>
    String.fromCharCode(letter.charCodeAt(0) - KATAKANA_TO_HIRAGANA_OFFSET),
  );
}

/** Does the text contain any Japanese characters? */
export function containsJapanese(text: string): boolean {
  return JAPANESE_SCRIPT.test(text);
}

/** Does the text contain any kanji? */
export function containsKanji(text: string): boolean {
  return KANJI.test(text);
}
