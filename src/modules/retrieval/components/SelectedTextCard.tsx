type SelectedTextCardProps = {
  selectedText: string;
};

export function SelectedTextCard({selectedText}: SelectedTextCardProps) {
  return (
    <p className="mt-4 rounded-card border border-border bg-surface-muted p-4 text-lg leading-relaxed">
      {selectedText}
    </p>
  );
}
