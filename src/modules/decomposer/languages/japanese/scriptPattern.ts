/** Hiragana, katakana and kanji. */
const JAPANESE_SCRIPT =
  /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u;

/** Does the text contain any Japanese characters? */
export function containsJapanese(text: string): boolean {
  return JAPANESE_SCRIPT.test(text);
}
