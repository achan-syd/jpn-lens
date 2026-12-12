import type {PublicPath} from 'wxt/browser';
import type {Dictionary} from '../../model/types';

/** Where `pnpm jmdict` puts the dictionary inside the extension. */
const JMDICT_PATH = '/jmdict/jmdict-eng.json' as PublicPath;

let dictionaryPromise: Promise<Dictionary> | undefined;

/** Load JMdict on the first call, then reuse it. */
export function loadDictionary(): Promise<Dictionary> {
  dictionaryPromise ??= fetchDictionary();
  return dictionaryPromise;
}

async function fetchDictionary(): Promise<Dictionary> {
  const response = await fetch(browser.runtime.getURL(JMDICT_PATH));
  if (!response.ok) throw new Error('Could not load the JMdict file');
  return (await response.json()) as Dictionary;
}
