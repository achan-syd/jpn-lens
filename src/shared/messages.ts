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
