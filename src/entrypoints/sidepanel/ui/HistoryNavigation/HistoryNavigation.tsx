import {ChevronLeft, ChevronRight} from 'lucide-react';

const ICON_SIZE = 18;

export function HistoryNavigation() {
  return (
    <nav className="history-navigation" aria-label="Search history">
      <button
        type="button"
        className="history-button"
        aria-label="Previous search"
      >
        <ChevronLeft size={ICON_SIZE} />
      </button>
      <button type="button" className="history-button" aria-label="Next search">
        <ChevronRight size={ICON_SIZE} />
      </button>
    </nav>
  );
}
