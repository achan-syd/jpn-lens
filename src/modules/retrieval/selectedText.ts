import type { Browser } from 'wxt/browser';

const SELECTED_TEXT_STORAGE_KEY = 'selectedText';

function toText(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

/** Store the latest highlighted text so any extension page can read it. */
export async function saveSelectedText(selectedText: string): Promise<void> {
  const currentText = await getSelectedText();
  if (selectedText === currentText) return;

  await browser.storage.session.set({
    [SELECTED_TEXT_STORAGE_KEY]: selectedText,
  });
}

export async function getSelectedText(): Promise<string> {
  const stored = await browser.storage.session.get(SELECTED_TEXT_STORAGE_KEY);
  return toText(stored[SELECTED_TEXT_STORAGE_KEY]);
}

/** Call `onChange` whenever the selected text changes. Returns an unsubscribe function. */
export function watchSelectedText(
  onChange: (selectedText: string) => void,
): () => void {
  const listener = (
    changes: Record<string, Browser.storage.StorageChange>,
    areaName: string,
  ) => {
    const change = changes[SELECTED_TEXT_STORAGE_KEY];
    if (areaName === 'session' && change) onChange(toText(change.newValue));
  };

  browser.storage.onChanged.addListener(listener);
  return () => browser.storage.onChanged.removeListener(listener);
}
