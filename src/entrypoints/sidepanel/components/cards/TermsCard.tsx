import type {DictionaryEntry} from '@/services/dictionary-search';
import {CompactEntry} from '../texts/CompactEntry';

type TermsCardProperties = {
  entries: readonly DictionaryEntry[];
};

/** A card listing dictionary terms. */
export function TermsCard({entries}: TermsCardProperties) {
  return (
    <div className="terms-card">
      <h2 className="terms-title">Terms</h2>
      <ul>
        {entries.map((entry, index) => (
          // The same word can appear twice, so the id alone isn't unique.
          <li key={`${index}-${entry.id}`} className="term-row">
            <CompactEntry entry={entry} />
          </li>
        ))}
      </ul>
    </div>
  );
}
