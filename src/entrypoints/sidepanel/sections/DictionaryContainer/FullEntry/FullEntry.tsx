import type {DictionaryEntry} from '@/services/dictionary-search';
import type {LanguageID} from '@/services/languages';
import {DetailedEntry} from '../DetailedEntry/DetailedEntry';
import {ExampleCard} from './ExampleCard/ExampleCard';

type FullEntryProperties = {
  entry: DictionaryEntry;
  language: LanguageID | null;
};

export function FullEntry({entry, language}: FullEntryProperties) {
  return (
    <div>
      <DetailedEntry entry={entry} />
      <ExampleCard entry={entry} language={language} />
    </div>
  );
}
