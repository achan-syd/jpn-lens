import type {LanguageTextRules, SelectionSize} from '../model/types';

/** Hiragana, katakana and kanji. */
const JAPANESE_SCRIPT =
  /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u;

/** Spaces, line breaks and punctuation, which a single word never contains. */
const PASSAGE_MARKERS = /[\s。、，．！？!?…]/u;

/** Longest expected word, e.g. 食べませんでした. */
const MAX_WORD_LENGTH = 8;

/** Honorific お/ご before kanji, e.g. お茶. */
const HONORIFIC_PREFIX = /^[おご](?=\p{Script=Han})/u;

/** One kanji/katakana stem plus optional hiragana, or hiragana only. */
const SINGLE_WORD_SHAPE =
  /^(?:[\p{Script=Han}\p{Script=Katakana}ー]+\p{Script=Hiragana}*|\p{Script=Hiragana}+)$/u;

// TODO: Script-shape heuristic, misses cases like 本を and これは; consider kuromoji.
export class JapaneseTextRules implements LanguageTextRules {
  readonly language = 'ja';

  isWrittenIn(text: string): boolean {
    return JAPANESE_SCRIPT.test(text);
  }

  classify(text: string): SelectionSize {
    return this.isSingleWord(text) ? 'word' : 'passage';
  }

  private isSingleWord(text: string): boolean {
    const hasPassageMarker = PASSAGE_MARKERS.test(text);
    const isTooLong = [...text].length > MAX_WORD_LENGTH;
    if (hasPassageMarker || isTooLong) return false;

    const textWithoutPrefix = text.replace(HONORIFIC_PREFIX, '');
    return SINGLE_WORD_SHAPE.test(textWithoutPrefix);
  }
}
