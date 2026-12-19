import type {DictionaryEntry} from '@/services/dictionary-search';
import type {LanguageID} from '@/services/languages';
import {CompactEntry} from './CompactEntry/CompactEntry';
import {FullEntry} from './FullEntry/FullEntry';

type DictionaryContainerProperties = {
  entries: readonly DictionaryEntry[];
  isFull: boolean;
  language: LanguageID | null;
};

/** The entries, each in full when `isFull`, else in short. */
export function DictionaryContainer({
  entries,
  isFull,
  language,
}: DictionaryContainerProperties) {
  return (
    <div className="terms-card">
      <h2 className="terms-title">Terms</h2>
      <ul>
        {entries.map(entry => (
          <li key={entry.id} className="term-row">
            {isFull ? (
              <FullEntry entry={entry} language={language} />
            ) : (
              <CompactEntry entry={entry} />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
