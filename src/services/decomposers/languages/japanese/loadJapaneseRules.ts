import type {LanguageTextRules} from '../../model/types';
import {loadTokenizer} from './kuromojiLoader';
import {KuromojiJapaneseRules} from './kuromojiRules';

/** Load the dictionary and build the Japanese rules. */
export async function loadJapaneseRules(): Promise<LanguageTextRules> {
  const tokenizer = await loadTokenizer();
  return new KuromojiJapaneseRules(tokenizer);
}
