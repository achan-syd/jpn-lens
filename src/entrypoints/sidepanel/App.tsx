import {SelectedTextCard, useSelectedText} from '@/modules/retrieval/ui';

const EMPTY_STATE_HINT =
  'Highlight text on a page, right-click, and choose “Lens it”.';

export default function App() {
  const selectedText = useSelectedText();
  const hasSelectedText = selectedText.kind !== 'empty';

  return (
    <main className="min-h-screen bg-surface p-4 font-sans text-text">
      <h1 className="text-sm font-medium text-muted">jpn-lens</h1>
      {hasSelectedText ? (
        <SelectedTextCard selectedText={selectedText.text} />
      ) : (
        <p className="mt-4 text-muted">{EMPTY_STATE_HINT}</p>
      )}
    </main>
  );
}
