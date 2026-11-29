type SelectedTextCardProps = {
  selectedText: string;
};

export function SelectedTextCard({ selectedText }: SelectedTextCardProps) {
  if (!selectedText) {
    return (
      <p className="mt-4 text-muted">
        Highlight text on a page, right-click, and choose “Lens it”.
      </p>
    );
  }

  return (
    <p className="mt-4 rounded-card border border-border bg-surface-muted p-4 text-lg leading-relaxed">
      {selectedText}
    </p>
  );
}
