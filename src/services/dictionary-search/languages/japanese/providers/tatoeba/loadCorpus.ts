import type {PublicPath} from 'wxt/browser';
import type {Corpus, SentenceIndex, Sentences} from './tatoebaTypes';

/** Where `pnpm tatoeba` puts the sentences inside the extension. */
const SENTENCES_PATH = '/tatoeba/sentences.json' as PublicPath;
const INDEX_PATH = '/tatoeba/index.json' as PublicPath;

let corpusPromise: Promise<Corpus> | undefined;

export function loadCorpus(): Promise<Corpus> {
  corpusPromise ??= fetchCorpus();
  return corpusPromise;
}

async function fetchCorpus(): Promise<Corpus> {
  const [sentences, index] = await Promise.all([
    fetchJson<Sentences>(SENTENCES_PATH),
    fetchJson<SentenceIndex>(INDEX_PATH),
  ]);
  return {sentences, index};
}

async function fetchJson<T>(path: PublicPath): Promise<T> {
  const response = await fetch(browser.runtime.getURL(path));
  if (!response.ok) throw new Error(`Could not load ${path}`);
  return (await response.json()) as T;
}
