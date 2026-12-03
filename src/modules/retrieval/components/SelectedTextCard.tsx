type SelectedTextCardProps = {
  selectedText: string;
};

export function SelectedTextCard({selectedText}: SelectedTextCardProps) {
  return <p className="selection-card">{selectedText}</p>;
}
