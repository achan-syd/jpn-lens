import type {Browser} from 'wxt/browser';
import {EMPTY_SELECTED_TEXT, type SelectedText} from '../model/types';

const SELECTED_TEXT_STORAGE_KEY = 'selectedText';
const SESSION_STORAGE_AREA = 'session';

/** Only this file writes the key, so checking the shape is enough. */
function isSelectedText(value: unknown): value is SelectedText {
  return (
    typeof value === 'object' &&
    value !== null &&
    'text' in value &&
    typeof value.text === 'string' &&
    'language' in value &&
    (typeof value.language === 'string' || value.language === null)
  );
}

function toSelectedText(value: unknown): SelectedText {
  return isSelectedText(value) ? value : EMPTY_SELECTED_TEXT;
}

/** Save the selection, unless the same text is already saved. */
export async function saveSelectedText(
  selectedText: SelectedText,
): Promise<void> {
  const currentSelectedText = await getSelectedText();
  if (selectedText.text === currentSelectedText.text) return;

  await browser.storage.session.set({
    [SELECTED_TEXT_STORAGE_KEY]: selectedText,
  });
}

/** Forget the saved selection. */
export async function clearSelectedText(): Promise<void> {
  await browser.storage.session.set({
    [SELECTED_TEXT_STORAGE_KEY]: EMPTY_SELECTED_TEXT,
  });
}

/** Read the saved selection, or an empty one if nothing is saved. */
export async function getSelectedText(): Promise<SelectedText> {
  const storedValues = await browser.storage.session.get(
    SELECTED_TEXT_STORAGE_KEY,
  );
  return toSelectedText(storedValues[SELECTED_TEXT_STORAGE_KEY]);
}

/** Call `onChange` when the saved selection changes; returns an unsubscribe function. */
export function watchSelectedText(
  onChange: (selectedText: SelectedText) => void,
): () => void {
  const handleStorageChange = (
    changes: Record<string, Browser.storage.StorageChange>,
    areaName: string,
  ) => {
    const selectedTextChange = changes[SELECTED_TEXT_STORAGE_KEY];
    const isSessionChange = areaName === SESSION_STORAGE_AREA;
    if (!isSessionChange || !selectedTextChange) return;

    onChange(toSelectedText(selectedTextChange.newValue));
  };

  browser.storage.onChanged.addListener(handleStorageChange);
  return () => browser.storage.onChanged.removeListener(handleStorageChange);
}
