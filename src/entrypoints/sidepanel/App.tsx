import {DecomposedText, useDecomposition} from '@/modules/decomposer/ui';
import type {Word} from '@/modules/decomposer';
import {SelectedTextCard, useSelectedText} from '@/modules/retrieval/ui';
import {TranslationCard, useTranslation} from '@/modules/translation/ui';

const EMPTY_STATE_HINT =
  'Highlight text on a page, right-click, and choose “Lens it”.';

export default function App() {
  const selectedText = useSelectedText();
  const words = useDecomposition(selectedText.text);
  const translation = useTranslation(words, selectedText.language);

  return (
    <main className="min-h-screen bg-surface p-4 font-sans text-text">
      <Selection text={selectedText.text} words={words} />
      <TranslationCard translation={translation} />
    </main>
  );
}

type SelectionProperties = {
  text: string;
  words: Word[];
};

/** The hint, the plain text while the dictionary loads, or the words. */
function Selection({text, words}: SelectionProperties) {
  if (text === '') return <p className="text-muted">{EMPTY_STATE_HINT}</p>;
  if (words.length === 0) return <SelectedTextCard selectedText={text} />;
  return (
    <div className="selection-card">
      <DecomposedText words={words} />
    </div>
  );
}
