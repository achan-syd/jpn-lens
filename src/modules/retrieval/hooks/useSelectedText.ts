import {useEffect, useState} from 'react';
import {getSelectedText, watchSelectedText} from '../storage/selectedText';

/** The latest highlighted text, kept in sync with storage. */
export function useSelectedText(): string {
  const [selectedText, setSelectedText] = useState('');

  useEffect(() => {
    void getSelectedText().then(setSelectedText);
    return watchSelectedText(setSelectedText);
  }, []);

  return selectedText;
}
