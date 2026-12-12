import {detectLanguage} from '@/services/decomposers';
import {saveSelectedText} from '@/services/retrieval';

/** Save the text with its language; text in no supported language is ignored. */
export function handleSelectedText(rawText: string): void {
  const text = rawText.trim();
  const language = detectLanguage(text);
  if (!language) return;

  saveSelectedText({text, language}).catch(error => {
    console.warn('jpn-lens: could not save the selection', error);
  });
}
