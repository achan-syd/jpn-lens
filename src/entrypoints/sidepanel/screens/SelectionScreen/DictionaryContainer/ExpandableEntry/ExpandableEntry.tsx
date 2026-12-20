import {useState} from 'react';
import {ChevronDown, ChevronUp} from 'lucide-react';
import type {DictionaryEntry} from '@/services/dictionary-search';
import {CompactEntry} from '../CompactEntry/CompactEntry';
import {DetailedEntry} from '../DetailedEntry/DetailedEntry';

type ExpandableEntryProperties = {
  entry: DictionaryEntry;
};

const EXPAND_ICON_SIZE = 18;

export function ExpandableEntry({entry}: ExpandableEntryProperties) {
  const [isExpanded, setIsExpanded] = useState(false);
  const ToggleIcon = isExpanded ? ChevronUp : ChevronDown;

  return (
    <div className="term-expandable">
      <button
        type="button"
        className="term-expand-button"
        aria-label={isExpanded ? 'Show less' : 'Show more'}
        aria-expanded={isExpanded}
        onClick={() => {
          setIsExpanded(!isExpanded);
        }}
      >
        <ToggleIcon size={EXPAND_ICON_SIZE} />
      </button>
      {isExpanded ? (
        <DetailedEntry entry={entry} />
      ) : (
        <CompactEntry entry={entry} />
      )}
    </div>
  );
}
