import type {ReactNode} from 'react';

type SelectionContainerProperties = {
  selectedText: ReactNode;
  translatedText: ReactNode;
};

/** One card: the selection, with its translation below. */
export function SelectionContainer({
  selectedText,
  translatedText,
}: SelectionContainerProperties) {
  return (
    <div className="selection-card">
      {selectedText}
      {translatedText}
    </div>
  );
}
