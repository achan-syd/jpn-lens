import type {Browser} from 'wxt/browser';

const SELECTED_TEXT_STORAGE_KEY = 'selectedText';
const SESSION_STORAGE_AREA = 'session';

function toStringOrEmpty(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

/**
 * Store the latest highlighted text so any extension page can read it.
 * Does nothing if the text is the same as the one already saved.
 */
export async function saveSelectedText(selectedText: string): Promise<void> {
  const currentText = await getSelectedText();
  if (selectedText === currentText) return;

  await browser.storage.session.set({
    [SELECTED_TEXT_STORAGE_KEY]: selectedText,
  });
}

/** Read the latest highlighted text. Returns an empty string if none is saved. */
export async function getSelectedText(): Promise<string> {
  const storedValues = await browser.storage.session.get(
    SELECTED_TEXT_STORAGE_KEY,
  );
  return toStringOrEmpty(storedValues[SELECTED_TEXT_STORAGE_KEY]);
}

/** Call `onChange` whenever the selected text changes. Returns an unsubscribe function. */
export function watchSelectedText(
  onChange: (selectedText: string) => void,
): () => void {
  const handleStorageChange = (
    changes: Record<string, Browser.storage.StorageChange>,
    areaName: string,
  ) => {
    const selectedTextChange = changes[SELECTED_TEXT_STORAGE_KEY];
    const isSessionChange = areaName === SESSION_STORAGE_AREA;
    if (!isSessionChange || !selectedTextChange) return;

    onChange(toStringOrEmpty(selectedTextChange.newValue));
  };

  browser.storage.onChanged.addListener(handleStorageChange);
  return () => browser.storage.onChanged.removeListener(handleStorageChange);
}
