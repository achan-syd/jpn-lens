import type {DictionaryEntry} from '@/services/dictionary-search';
import type {LanguageID} from '@/services/languages';
import {ExpandableEntry} from './ExpandableEntry/ExpandableEntry';
import {FullEntry} from './FullEntry/FullEntry';

type DictionaryContainerProperties = {
  entries: readonly DictionaryEntry[];
  isFull: boolean;
  language: LanguageID | null;
};

/** The entries, each in full when `isFull`, else in short and expandable. */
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
              <ExpandableEntry entry={entry} />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
