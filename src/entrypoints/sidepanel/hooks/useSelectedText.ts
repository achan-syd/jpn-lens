import {useEffect, useState} from 'react';
import {
  EMPTY_SELECTED_TEXT,
  clearSelectedText,
  getSelectedText,
  watchSelectedText,
  type SelectedText,
} from '@/services/retrieval';

type SelectedTextState = {
  selectedText: SelectedText;
  clear: () => void;
};

/** The saved selection, kept in sync with storage, and a way to clear it. */
export function useSelectedText(): SelectedTextState {
  const [selectedText, setSelectedText] = useState(EMPTY_SELECTED_TEXT);

  useEffect(() => {
    void getSelectedText().then(setSelectedText);
    return watchSelectedText(setSelectedText);
  }, []);

  return {selectedText, clear: () => void clearSelectedText()};
}
