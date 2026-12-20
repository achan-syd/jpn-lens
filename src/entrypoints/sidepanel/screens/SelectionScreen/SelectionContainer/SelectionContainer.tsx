import type {ReactNode} from 'react';
import {X} from 'lucide-react';

type SelectionContainerProperties = {
  selectedText: ReactNode;
  translatedText: ReactNode;
  onClear: () => void;
};

const CLEAR_ICON_SIZE = 18;

/** One card: the selection, with its translation below. */
export function SelectionContainer({
  selectedText,
  translatedText,
  onClear,
}: SelectionContainerProperties) {
  return (
    <div className="selection-card">
      <button
        type="button"
        className="selection-clear-button"
        aria-label="Clear selection"
        onClick={onClear}
      >
        <X size={CLEAR_ICON_SIZE} />
      </button>
      <div className="pr-8">{selectedText}</div>
      {translatedText}
    </div>
  );
}
