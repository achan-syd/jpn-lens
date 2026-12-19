import type {TextSegment} from '@/services/decomposers';
import {HIGHLIGHT_DECOMPOSITION} from '@/config/featureFlags';
import {DecomposedText} from './sections/SelectionContainer/SelectedText/DecomposedText';
import {HighlightedText} from './sections/SelectionContainer/SelectedText/HighlightedText';
import {PlainSelectedText} from './sections/SelectionContainer/SelectedText/PlainSelectedText';
import {TranslatedText} from './sections/SelectionContainer/Translation/TranslatedText';
import {DictionaryContainer} from './sections/DictionaryContainer/DictionaryContainer';
import {SelectionContainer} from './sections/SelectionContainer/SelectionContainer';
import {useDecomposition} from './hooks/useDecomposition';
import {useLogDecomposition} from './hooks/useLogDecomposition';
import {useSelectedText} from './hooks/useSelectedText';
import {useTermSearch} from './hooks/useTermSearch';
import {useTranslation} from './hooks/useTranslation';
import type {ReactNode} from 'react';

const EMPTY_STATE_HINT =
  'Highlight text on a page, right-click, and choose “Lens it”.';

export default function App() {
  const selectedText = useSelectedText();
  const decomposedPassage = useDecomposition(selectedText.text);
  useLogDecomposition(decomposedPassage);
  const dictionaryEntries = useTermSearch(
    decomposedPassage,
    selectedText.language,
  );
  const passageTranslation = useTranslation(
    decomposedPassage,
    selectedText.language,
  );

  return (
    <main className="flex min-h-screen flex-col bg-surface p-4 font-sans text-text">
      {selectedText.text === '' ? (
        <p className="text-muted">{EMPTY_STATE_HINT}</p>
      ) : (
        <>
          <SelectionContainer
            selectedText={toSelectionElement(
              selectedText.text,
              decomposedPassage,
            )}
            translatedText={<TranslatedText translation={passageTranslation} />}
          />
          <DictionaryContainer
            entries={dictionaryEntries}
            isFull={decomposedPassage.length === 1}
            language={selectedText.language}
          />
        </>
      )}
    </main>
  );
}

/** The plain text while the dictionary loads, then the decomposed passage. */
function toSelectionElement(
  text: string,
  decomposedPassage: TextSegment[],
): ReactNode {
  if (decomposedPassage.length === 0)
    return <PlainSelectedText selectedText={text} />;
  if (HIGHLIGHT_DECOMPOSITION)
    return <HighlightedText segments={decomposedPassage} />;
  return <DecomposedText segments={decomposedPassage} />;
}
