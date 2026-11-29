import { SelectedTextCard, useSelectedText } from '@/modules/retrieval/ui';

export default function App() {
  const selectedText = useSelectedText();

  return (
    <main className="min-h-screen bg-surface p-4 font-sans text-text">
      <h1 className="text-sm font-medium text-muted">jpn-lens</h1>
      <SelectedTextCard selectedText={selectedText} />
    </main>
  );
}
