import {EmptyScreen} from './screens/EmptyScreen/EmptyScreen';
import {SelectionScreen} from './screens/SelectionScreen/SelectionScreen';
import {useSelectedText} from './hooks/useSelectedText';

export default function App() {
  const {selectedText, clear} = useSelectedText();

  return (
    <main className="flex min-h-screen flex-col bg-surface p-4 font-sans text-text">
      {selectedText.text === '' ? (
        <EmptyScreen />
      ) : (
        <SelectionScreen selectedText={selectedText} onClear={clear} />
      )}
    </main>
  );
}
