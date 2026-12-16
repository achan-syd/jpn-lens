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
export async function translateText(
  text: string,
  signal?: AbortSignal,
): Promise<string> {
  const translator = await loadTranslator();
  return translator.translate(text, {signal});
}

/** Create the translator on first use, then reuse it. */
function loadTranslator(): Promise<Translator> {
  if (!('Translator' in self)) {
    throw new Error('This browser has no built-in translator.');
  }

  // PATCH: was Translator.create(LANGUAGE_PAIR)
  translatorPromise ??= createAfterGesture().catch((error: unknown) => {
    translatorPromise = undefined; // allow a retry
    throw error;
  });
  return translatorPromise;
}

// PATCH: temporary patch, backlog for cleaner solution - required user click on page to download language pack

async function createAfterGesture(): Promise<Translator> {
  const availability = await Translator.availability(LANGUAGE_PAIR);
  if (availability === 'downloadable' || availability === 'downloading') {
    await waitForUserGesture();
  }
  return Translator.create(LANGUAGE_PAIR);
}

/** Wait for the next click or keypress in the panel. */
function waitForUserGesture(): Promise<void> {
  if (navigator.userActivation.isActive) return Promise.resolve();
  return new Promise(resolve => {
    const events = ['pointerdown', 'keydown'];
    const done = () => {
      events.forEach(event => {
        removeEventListener(event, done);
      });
      resolve();
    };
    events.forEach(event => {
      addEventListener(event, done);
    });
  });
}
