type PlainSelectedTextProperties = {
  selectedText: string;
};

/** The selection as highlighted, before it's split into words. */
export function PlainSelectedText({selectedText}: PlainSelectedTextProperties) {
  return <p>{selectedText}</p>;
}
