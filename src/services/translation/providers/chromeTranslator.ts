import {
  DEFAULT_NATIVE_LANGUAGE,
  DEFAULT_TARGET_LANGUAGE,
} from '@/services/languages';

// From the language being learned into the reader's own
const LANGUAGE_PAIR = {
  sourceLanguage: DEFAULT_TARGET_LANGUAGE,
  targetLanguage: DEFAULT_NATIVE_LANGUAGE,
};

let translatorPromise: Promise<Translator> | undefined;

/** Translate with Chrome's built-in translator. */
export async function translateText(text: string): Promise<string> {
  const translator = await loadTranslator();
  return translator.translate(text);
}

/** Create the translator on first use, then reuse it. */
function loadTranslator(): Promise<Translator> {
  if (!('Translator' in self)) {
    throw new Error('This browser has no built-in translator.');
  }

  translatorPromise ??= Translator.create(LANGUAGE_PAIR).catch(
    (error: unknown) => {
      translatorPromise = undefined; // allow a retry
      throw error;
    },
  );
  return translatorPromise;
}
