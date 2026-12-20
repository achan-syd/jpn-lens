import {TextSelect} from 'lucide-react';

const ICON_SIZE = 40;

export function EmptyScreen() {
  return (
    <section className="empty-state">
      <TextSelect size={ICON_SIZE} strokeWidth={1.25} className="empty-icon" />
      <h1 className="empty-title">Highlight text to translate</h1>
      <p className="empty-hint">Select Japanese text on any page.</p>
    </section>
  );
}
