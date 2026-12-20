import {LANGUAGE_PAIR} from './chromeConfig';

let cachedTranslator: Promise<Translator> | undefined;

/** Create the translator on first use, then reuse it. */
export function loadTranslator(): Promise<Translator> {
  if (!('Translator' in self)) {
    return Promise.reject(
      new Error('This browser has no built-in translator.'),
    );
  }

  cachedTranslator ??= Translator.create(LANGUAGE_PAIR).catch(
    (error: unknown) => {
      cachedTranslator = undefined; // allow a retry
      throw error;
    },
  );
  return cachedTranslator;
}
