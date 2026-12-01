import {TokenizerBuilder} from '@patdx/kuromoji';
import type {PublicPath} from 'wxt/browser';
import type {JapaneseTokenizer} from './kuromojiRules';

/** Where `pnpm copy-dict` puts the dictionary inside the extension. */
const DICTIONARY_FOLDER = '/dict/';

/** Build kuromoji's tokenizer from the dictionary bundled in the extension. */
export function loadTokenizer(): Promise<JapaneseTokenizer> {
  const builder = new TokenizerBuilder({
    loader: {loadArrayBuffer: loadDictionaryFile},
  });
  return builder.build();
}

/** Read one gzipped dictionary file from the extension and unzip it. */
async function loadDictionaryFile(fileName: string): Promise<ArrayBuffer> {
  const path = `${DICTIONARY_FOLDER}${fileName}` as PublicPath;
  const response = await fetch(browser.runtime.getURL(path));
  if (!response.ok || !response.body) {
    throw new Error(`Could not load dictionary file ${fileName}`);
  }

  const unzipped = response.body.pipeThrough(new DecompressionStream('gzip'));
  return new Response(unzipped).arrayBuffer();
}
