import type {LanguageTextRules} from '../../model/types';
import {loadTokenizer} from './sudachiLoader';
import {SudachiJapaneseRules} from './sudachiRules';

/** Load the dictionary and build the Japanese rules. */
export async function loadJapaneseRules(): Promise<LanguageTextRules> {
  const tokenizer = await loadTokenizer();
  return new SudachiJapaneseRules(tokenizer);
}
