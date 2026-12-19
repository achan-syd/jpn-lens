type PlainSelectedTextProperties = {
  selectedText: string;
};

/** The selection as highlighted, before it's split into segments. */
export function PlainSelectedText({selectedText}: PlainSelectedTextProperties) {
  return <p>{selectedText}</p>;
}
