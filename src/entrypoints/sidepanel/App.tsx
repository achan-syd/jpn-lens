import {DecomposedText, useDecomposition} from '@/modules/decomposer/ui';
import type {Word} from '@/modules/decomposer';
import {SelectedTextCard, useSelectedText} from '@/modules/retrieval/ui';

const EMPTY_STATE_HINT =
  'Highlight text on a page, right-click, and choose “Lens it”.';

export default function App() {
  const selectedText = useSelectedText();
  const words = useDecomposition(selectedText.text);

  return (
    <main className="min-h-screen bg-surface p-4 font-sans text-text">
      <h1 className="text-sm font-medium text-muted">jpn-lens</h1>
      <Selection text={selectedText.text} words={words} />
    </main>
  );
}

type SelectionProps = {
  text: string;
  words: Word[];
};

/** The hint, the plain text while the dictionary loads, or the words. */
function Selection({text, words}: SelectionProps) {
  if (text === '') return <p className="mt-4 text-muted">{EMPTY_STATE_HINT}</p>;
  if (words.length === 0) return <SelectedTextCard selectedText={text} />;
  return <DecomposedText words={words} />;
}
