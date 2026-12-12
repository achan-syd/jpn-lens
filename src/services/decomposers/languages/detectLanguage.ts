import type {LanguageID} from '@/services/languages';
import {containsJapanese} from './japanese/characters';

/** Which supported language the text is in, or null if none. */
export function detectLanguage(text: string): LanguageID | null {
  return containsJapanese(text) ? 'ja' : null;
}
