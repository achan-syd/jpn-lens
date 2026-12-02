import type {LanguageID} from '@/shared/languages';
import {containsJapanese} from './japanese/scriptPattern';

/** Which supported language the text is in, or null if none. */
export function detectLanguage(text: string): LanguageID | null {
  return containsJapanese(text) ? 'ja' : null;
}
