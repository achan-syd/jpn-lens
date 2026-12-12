import {loadJapaneseRules} from './languages/japanese/loadJapaneseRules';
import type {LanguageTextRules, Word} from './model/types';

let japaneseRulesPromise: Promise<LanguageTextRules> | undefined;

/** Split the text into words; the first call loads the dictionary. */
export async function decompose(text: string): Promise<Word[]> {
  const rules = await getJapaneseRules();
  return rules.decompose(text);
}

/** Load the dictionary on first use, then reuse it. */
function getJapaneseRules(): Promise<LanguageTextRules> {
  japaneseRulesPromise ??= loadJapaneseRules();
  return japaneseRulesPromise;
}
