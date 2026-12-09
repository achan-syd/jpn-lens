import type {PublicPath} from 'wxt/browser';

/** The parts of the JMdict file we read. */
export type Jmdict = {
  readonly tags: Readonly<Record<string, string>>;
  readonly words: readonly JmdictWord[];
};

export type JmdictWord = {
  readonly id: string;
  readonly kanji: readonly {readonly text: string}[];
  readonly kana: readonly {
    readonly text: string;
    readonly appliesToKanji: readonly string[];
  }[];
  readonly sense: readonly {
    readonly partOfSpeech: readonly string[];
    readonly appliesToKanji: readonly string[];
    readonly gloss: readonly {readonly text: string}[];
  }[];
};

const JMDICT_PATH = '/jmdict/jmdict-eng.json';

/** Read the dictionary bundled in the extension. */
export async function loadJmdict(): Promise<Jmdict> {
  const url = browser.runtime.getURL(JMDICT_PATH as PublicPath);
  const response = await fetch(url);
  if (!response.ok) throw new Error('Could not load JMdict');
  return response.json();
}
