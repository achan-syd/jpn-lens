import type {ReactNode} from 'react';
import type {TextSegment} from '@/services/decomposers';
import type {SelectedText} from '@/services/retrieval';
import {HIGHLIGHT_DECOMPOSITION} from '@/config/featureFlags';
import {useDecomposition} from '../../hooks/useDecomposition';
import {useLogDecomposition} from '../../hooks/useLogDecomposition';
import {useTermSearch} from '../../hooks/useTermSearch';
import {useTranslation} from '../../hooks/useTranslation';
import {DictionaryContainer} from './DictionaryContainer/DictionaryContainer';
import {DecomposedText} from './SelectionContainer/SelectedText/DecomposedText';
import {HighlightedText} from './SelectionContainer/SelectedText/HighlightedText';
import {PlainSelectedText} from './SelectionContainer/SelectedText/PlainSelectedText';
import {SelectionContainer} from './SelectionContainer/SelectionContainer';
import {TranslatedText} from './SelectionContainer/Translation/TranslatedText';

type SelectionScreenProperties = {
  selectedText: SelectedText;
  onClear: () => void;
};

export function SelectionScreen({
  selectedText,
  onClear,
}: SelectionScreenProperties) {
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
    <>
      <SelectionContainer
        selectedText={toSelectionElement(selectedText.text, decomposedPassage)}
        translatedText={<TranslatedText translation={passageTranslation} />}
        onClear={onClear}
      />
      <DictionaryContainer
        entries={dictionaryEntries}
        isFull={decomposedPassage.length === 1}
        language={selectedText.language}
      />
    </>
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
