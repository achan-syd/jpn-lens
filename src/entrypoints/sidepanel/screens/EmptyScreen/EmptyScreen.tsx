import {TextSelect} from 'lucide-react';

const ICON_SIZE = 40;

export function EmptyScreen() {
  return (
    <section className="screen-card">
      <TextSelect size={ICON_SIZE} strokeWidth={1.25} className="screen-icon" />
      <h1 className="screen-title">Highlight text to translate</h1>
      <p className="screen-hint">Select Japanese text on any page.</p>
    </section>
  );
}
