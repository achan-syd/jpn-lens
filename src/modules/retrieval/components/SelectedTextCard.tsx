type SelectedTextCardProperties = {
  selectedText: string;
};

export function SelectedTextCard({selectedText}: SelectedTextCardProperties) {
  return <p className="selection-card">{selectedText}</p>;
}
