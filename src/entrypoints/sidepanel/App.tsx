import {DecomposedText, useDecomposition} from '@/modules/decomposer/ui';
import type {Word} from '@/modules/decomposer';
import {PlainSelectedText, useSelectedText} from '@/modules/retrieval/ui';
import {
  TranslatedText,
  TranslationCard,
  useTranslation,
} from '@/modules/translation/ui';
import type {ReactNode} from 'react';

const EMPTY_STATE_HINT =
  'Highlight text on a page, right-click, and choose “Lens it”.';

export default function App() {
  const selectedText = useSelectedText();
  const words = useDecomposition(selectedText.text);
  const translation = useTranslation(words, selectedText.language);

  return (
    <main className="flex min-h-screen flex-col gap-4 bg-surface p-4 font-sans text-text">
      {selectedText.text === '' ? (
        <p className="text-muted">{EMPTY_STATE_HINT}</p>
      ) : (
        <TranslationCard
          selectedText={toSelectionElement(selectedText.text, words)}
          translatedText={<TranslatedText translation={translation} />}
        />
      )}
      <div className="flex-1 rounded-card border border-border p-4" />
    </main>
  );
}

/** The plain text while the dictionary loads, then the words. */
function toSelectionElement(text: string, words: Word[]): ReactNode {
  if (words.length === 0) return <PlainSelectedText selectedText={text} />;
  return <DecomposedText words={words} />;
}
