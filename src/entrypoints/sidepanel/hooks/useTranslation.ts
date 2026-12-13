import {useEffect, useState} from 'react';
import {recompose, type TextSegment} from '@/services/decomposers';
import {DEFAULT_TARGET_LANGUAGE, type LanguageID} from '@/services/languages';
import {translateText, type Translation} from '@/services/translation';

const IDLE: Translation = {status: 'idle'};
const LOADING: Translation = {status: 'loading'};

/** The translation of the segments. */
export function useTranslation(
  segments: readonly TextSegment[],
  language: LanguageID | null,
): Translation {
  const isTranslatable = language === DEFAULT_TARGET_LANGUAGE;
  const text = isTranslatable ? recompose(segments) : '';
  const [result, setResult] = useState({sourceText: '', translation: LOADING});

  useEffect(() => {
    if (text === '') return;
    let isOutdated = false;

    async function showTranslation(): Promise<void> {
      const translation = await translate(text);
      if (!isOutdated) setResult({sourceText: text, translation});
    }
    void showTranslation();

    return () => {
      isOutdated = true;
    };
  }, [text]);

  if (!isTranslatable) return IDLE;
  // A result for an earlier text is out of date
  return result.sourceText === text ? result.translation : LOADING;
}

async function translate(text: string): Promise<Translation> {
  try {
    return {status: 'done', text: await translateText(text)};
  } catch (error) {
    console.warn('jpn-lens: could not translate the selection', error);
    const message = error instanceof Error ? error.message : String(error);
    return {status: 'error', message};
  }
}
