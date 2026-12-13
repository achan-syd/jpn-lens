import type {PublicPath} from 'wxt/browser';
import type {Jmdict} from './jmdictTypes';

/** Where `pnpm jmdict` puts the dictionary inside the extension. */
const JMDICT_PATH = '/jmdict/jmdict-examples-eng.json' as PublicPath;

let dictionaryPromise: Promise<Jmdict> | undefined;

/** Load JMdict on the first call, then reuse it. */
export function loadDictionary(): Promise<Jmdict> {
  dictionaryPromise ??= fetchDictionary();
  return dictionaryPromise;
}

async function fetchDictionary(): Promise<Jmdict> {
  const response = await fetch(browser.runtime.getURL(JMDICT_PATH));
  if (!response.ok) throw new Error('Could not load the JMdict file');
  return (await response.json()) as Jmdict;
}
