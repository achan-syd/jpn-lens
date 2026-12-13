import type {DictionaryEntry} from '@/services/dictionary-search';
import {CompactEntry} from '../texts/CompactEntry';
import {DetailedEntry} from '../texts/DetailedEntry';

type TermsCardProperties = {
  entries: readonly DictionaryEntry[];
  isDetailed: boolean;
};

/** The entries, each in full when `isDetailed`, else in short. */
export function TermsCard({entries, isDetailed}: TermsCardProperties) {
  return (
    <div className="terms-card">
      <h2 className="terms-title">Terms</h2>
      <ul>
        {entries.map(entry => (
          <li key={entry.id} className="term-row">
            {isDetailed ? (
              <DetailedEntry entry={entry} />
            ) : (
              <CompactEntry entry={entry} />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
