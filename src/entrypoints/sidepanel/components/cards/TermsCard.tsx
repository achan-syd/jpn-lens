import type {DictionaryEntry} from '@/services/dictionary-search';
import {CompactEntry} from '../texts/CompactEntry';
import {FullEntry} from '../texts/FullEntry';

type TermsCardProperties = {
  entries: readonly DictionaryEntry[];
  isFull: boolean;
};

/** The entries, each in full when `isFull`, else in short. */
export function TermsCard({entries, isFull}: TermsCardProperties) {
  return (
    <div className="terms-card">
      <h2 className="terms-title">Terms</h2>
      <ul>
        {entries.map(entry => (
          <li key={entry.id} className="term-row">
            {isFull ? (
              <FullEntry entry={entry} />
            ) : (
              <CompactEntry entry={entry} />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
