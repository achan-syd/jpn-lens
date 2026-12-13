import {SudachiStateless, TokenizeMode} from 'sudachi-wasm333';
import type {PublicPath} from 'wxt/browser';
import type {JapaneseTokenizer} from './sudachiRules';
import type {Token} from './sudachiTags';

/** Where `pnpm copy-dict` puts the dictionary inside the extension. */
const DICTIONARY_PATH = '/sudachi/system.dic' as PublicPath;

/** How sudachi splits text: A short, B middle, C long units like named entities. */
const SPLIT_MODE = TokenizeMode.A;

/** Build sudachi's tokenizer from the dictionary bundled in the extension. */
export async function loadTokenizer(): Promise<JapaneseTokenizer> {
  const sudachi = new SudachiStateless();
  await sudachi.initialize_browser(browser.runtime.getURL(DICTIONARY_PATH));
  return {
    tokenize: text => sudachi.tokenize_raw(text, SPLIT_MODE) as Token[],
  };
}
