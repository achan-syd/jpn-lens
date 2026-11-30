import {useEffect, useState} from 'react';
import {EMPTY_SELECTED_TEXT, type SelectedText} from '../model/types';
import {getSelectedText, watchSelectedText} from '../storage/selectedText';

/** The saved selection, kept in sync with storage. */
export function useSelectedText(): SelectedText {
  const [selectedText, setSelectedText] = useState(EMPTY_SELECTED_TEXT);

  useEffect(() => {
    void getSelectedText().then(setSelectedText);
    return watchSelectedText(setSelectedText);
  }, []);

  return selectedText;
}
