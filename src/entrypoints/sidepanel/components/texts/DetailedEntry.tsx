import type {ReadingPair} from '@/services/decomposers';
import type {DictionaryEntry} from '@/services/dictionary-search';
import {ReadingText} from './ReadingText';

type DetailedEntryProperties = {
  entry: DictionaryEntry;
};

/** The whole entry: the word with its reading, then every definition. */
export function DetailedEntry({entry}: DetailedEntryProperties) {
  return (
    <div>
      <div className="term-word-detailed">
        <ReadingText readingPairs={toReadingPairs(entry)} />
      </div>
      <ol className="term-definitions">
        {entry.senses.map((sense, index) => (
          <li key={index}>{sense.meanings.join('; ')}</li>
        ))}
      </ol>
    </div>
  );
}

/** The term with its reading above; a word written as read needs none. */
function toReadingPairs({term, reading}: DictionaryEntry): ReadingPair[] {
  return [{text: term, reading}];
}
