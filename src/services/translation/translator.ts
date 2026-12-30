import type {TranslatorSetup} from './model/types';
import {chromeTranslator} from './providers/chrome/chromeTranslator';

const provider = chromeTranslator;

export const TRANSLATOR_INFO_URL = provider.infoUrl;

export function translateText(
  text: string,
  signal?: AbortSignal,
): Promise<string> {
  return provider.translate(text, signal);
}

export function checkTranslatorSetup(): Promise<TranslatorSetup> {
  return provider.checkSetup();
}

export function installTranslator(
  onProgress: (percent: number) => void,
): Promise<void> {
  return provider.install(onProgress);
}
