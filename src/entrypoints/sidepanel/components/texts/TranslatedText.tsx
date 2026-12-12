import type {Translation} from '@/services/translation';

type TranslatedTextProperties = {
  translation: Translation;
};

/** The translation, or why there isn't one yet. */
export function TranslatedText({translation}: TranslatedTextProperties) {
  switch (translation.status) {
    case 'idle':
      return null;
    case 'loading':
      return <p className="translated-text text-muted">Translating…</p>;
    case 'error':
      return (
        <p className="translated-text text-muted">{translation.message}</p>
      );
    case 'done':
      return <p className="translated-text">{translation.text}</p>;
  }
}
