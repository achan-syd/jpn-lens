/** Sent by the content script when the user highlights text on a page. */
export type TextHighlightedMessage = {
  type: 'text-highlighted';
  text: string;
};

/** Returns true only if `value` really is a TextHighlightedMessage. */
export function isTextHighlightedMessage(
  value: unknown,
): value is TextHighlightedMessage {
  return (
    typeof value === 'object' &&
    value !== null &&
    'type' in value &&
    value.type === 'text-highlighted' &&
    'text' in value &&
    typeof value.text === 'string'
  );
}

/** Tell the background worker that the user highlighted text. */
export function sendTextHighlighted(text: string): Promise<void> {
  const message: TextHighlightedMessage = {type: 'text-highlighted', text};
  return browser.runtime.sendMessage(message);
}

/** Call `onTextHighlighted` for each highlight a content script reports. */
export function listenForTextHighlighted(
  onTextHighlighted: (text: string) => void,
): void {
  browser.runtime.onMessage.addListener((message: unknown) => {
    if (isTextHighlightedMessage(message)) onTextHighlighted(message.text);
  });
}
