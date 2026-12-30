import type {TranslationProvider} from '../../model/types';
import {CHROME_INFO_URL} from './chromeConfig';
import {checkChromeSetup, installChromeLanguagePack} from './chromeSetup';
import {loadTranslator} from './loadTranslator';

/** Chrome's built-in translator. */
export const chromeTranslator: TranslationProvider = {
  infoUrl: CHROME_INFO_URL,
  translate: translateWithChrome,
  checkSetup: checkChromeSetup,
  install: installChromeLanguagePack,
};

async function translateWithChrome(
  text: string,
  signal?: AbortSignal,
): Promise<string> {
  const translator = await loadTranslator();
  return translator.translate(text, {signal});
}
