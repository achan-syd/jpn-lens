import type {DictionaryEntry} from '@/services/dictionary-search';
import {DetailedEntry} from '../DetailedEntry/DetailedEntry';

type FullEntryProperties = {
  entry: DictionaryEntry;
};

/** Everything about an entry; for now the same as the detailed one. */
export function FullEntry({entry}: FullEntryProperties) {
  return <DetailedEntry entry={entry} />;
}
