import type {ReadingPair} from '@/services/decomposers';
import type {DictionaryEntry} from '@/services/dictionary-search';
import {ReadingText} from '@/entrypoints/sidepanel/ui/ReadingText/ReadingText';

type CompactEntryProperties = {
  entry: DictionaryEntry;
};

/** An entry in short: the word with its reading, and its first meaning. */
export function CompactEntry({entry}: CompactEntryProperties) {
  const [topSense] = entry.senses;

  return (
    <div>
      <div className="term-word">
        <ReadingText readingPairs={toReadingPairs(entry)} />
      </div>
      <p className="term-meaning">{topSense?.meanings.join('; ')}</p>
    </div>
  );
}

/** The term with its reading above; a word written as read needs none. */
function toReadingPairs({term, reading}: DictionaryEntry): ReadingPair[] {
  return [{text: term, reading}];
}
