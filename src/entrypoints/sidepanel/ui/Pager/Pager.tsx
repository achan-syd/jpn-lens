import type {ReactNode} from 'react';
import {ChevronLeft, ChevronRight} from 'lucide-react';

type PagerProperties = {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
};

type PagerButtonProperties = {
  label: string;
  isDisabled: boolean;
  onClick: () => void;
  children: ReactNode;
};

const ICON_SIZE = 18;

export function Pager({page, pageCount, onPageChange}: PagerProperties) {
  return (
    <nav className="pager" aria-label="Pages">
      <PagerButton
        label="Previous page"
        isDisabled={page <= 1}
        onClick={() => {
          onPageChange(page - 1);
        }}
      >
        <ChevronLeft size={ICON_SIZE} />
      </PagerButton>
      <PagerButton
        label="Next page"
        isDisabled={page >= pageCount}
        onClick={() => {
          onPageChange(page + 1);
        }}
      >
        <ChevronRight size={ICON_SIZE} />
      </PagerButton>
    </nav>
  );
}

function PagerButton({
  label,
  isDisabled,
  onClick,
  children,
}: PagerButtonProperties) {
  return (
    <button
      type="button"
      className="pager-button"
      aria-label={label}
      disabled={isDisabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
