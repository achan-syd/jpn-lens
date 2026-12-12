import {useEffect, useState} from 'react';
import {
  EMPTY_SELECTED_TEXT,
  getSelectedText,
  watchSelectedText,
  type SelectedText,
} from '@/services/retrieval';

/** The saved selection, kept in sync with storage. */
export function useSelectedText(): SelectedText {
  const [selectedText, setSelectedText] = useState(EMPTY_SELECTED_TEXT);

  useEffect(() => {
    void getSelectedText().then(setSelectedText);
    return watchSelectedText(setSelectedText);
  }, []);

  return selectedText;
}
