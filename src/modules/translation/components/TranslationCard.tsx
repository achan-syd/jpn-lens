import type {Translation} from '../model/types';

type TranslationCardProperties = {
  translation: Translation;
};

/** The translation, or why there isn't one yet. */
export function TranslationCard({translation}: TranslationCardProperties) {
  switch (translation.status) {
    case 'idle':
      return null;
    case 'loading':
      return <p className="text-muted">Translating…</p>;
    case 'error':
      return <p className="text-muted">{translation.message}</p>;
    case 'done':
      return <p>{translation.text}</p>;
  }
}
