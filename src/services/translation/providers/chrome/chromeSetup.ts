import type {TranslatorSetup} from '../../model/types';
import {LANGUAGE_PAIR} from './chromeConfig';

export async function checkChromeSetup(): Promise<TranslatorSetup> {
  if (!('Translator' in self)) return 'unsupported';

  switch (await Translator.availability(LANGUAGE_PAIR)) {
    case 'available':
      return 'ready';
    case 'downloadable':
    case 'downloading':
      return 'needs-install';
    case 'unavailable':
      return 'unsupported';
  }
}

/** Chrome only allows the download right after a user click. */
export async function installChromeLanguagePack(
  onProgress: (percent: number) => void,
): Promise<void> {
  const translator = await Translator.create({
    ...LANGUAGE_PAIR,
    monitor: monitor => {
      monitor.addEventListener('downloadprogress', event => {
        onProgress(Math.round(event.loaded * 100));
      });
    },
  });
  translator.destroy();
}
