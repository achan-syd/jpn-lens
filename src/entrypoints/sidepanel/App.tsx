import type {Word} from '@/services/decomposers';
import {DecomposedText} from './components/texts/DecomposedText';
import {PlainSelectedText} from './components/texts/PlainSelectedText';
import {TranslatedText} from './components/texts/TranslatedText';
import {TermsCard, type TermEntry} from './components/cards/TermsCard';
import {TranslationCard} from './components/cards/TranslationCard';
import {useDecomposition} from './hooks/useDecomposition';
import {useSelectedText} from './hooks/useSelectedText';
import {useTranslation} from './hooks/useTranslation';
import type {ReactNode} from 'react';

// Until the dictionary is wired up.
const NO_TERMS: readonly TermEntry[] = [];

const EMPTY_STATE_HINT =
  'Highlight text on a page, right-click, and choose “Lens it”.';

export default function App() {
  const selectedText = useSelectedText();
  const words = useDecomposition(selectedText.text);
  const translation = useTranslation(words, selectedText.language);

  return (
    <main className="flex min-h-screen flex-col bg-surface p-4 font-sans text-text">
      {selectedText.text === '' ? (
        <p className="text-muted">{EMPTY_STATE_HINT}</p>
      ) : (
        <>
          <TranslationCard
            selectedText={toSelectionElement(selectedText.text, words)}
            translatedText={<TranslatedText translation={translation} />}
          />
          <TermsCard entries={NO_TERMS} />
        </>
      )}
    </main>
  );
}

/** The plain text while the dictionary loads, then the words. */
function toSelectionElement(text: string, words: Word[]): ReactNode {
  if (words.length === 0) return <PlainSelectedText selectedText={text} />;
  return <DecomposedText words={words} />;
}
