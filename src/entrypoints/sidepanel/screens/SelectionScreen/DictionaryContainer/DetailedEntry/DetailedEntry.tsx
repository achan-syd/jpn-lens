import type {ReadingPair} from '@/services/decomposers';
import type {
  DictionaryEntry,
  JapaneseEntry,
} from '@/services/dictionary-search';
import {toJlptLevelColors} from '@/entrypoints/sidepanel/hooks/jlptLevelColors';
import {ReadingText} from '@/entrypoints/sidepanel/ui/ReadingText/ReadingText';
import {ExampleSentence} from '../ExampleSentence/ExampleSentence';

type DetailedEntryProperties = {
  entry: DictionaryEntry;
};

type BadgesProperties = {
  entry: DictionaryEntry;
};

/** The whole entry: the word, its badges, then every definition. */
export function DetailedEntry({entry}: DetailedEntryProperties) {
  return (
    <div>
      <div className="term-word-detailed">
        <ReadingText readingPairs={toReadingPairs(entry)} />
      </div>
      <Badges entry={entry} />
      <ol className="term-definitions">
        {entry.senses.map((sense, index) => (
          <li key={index}>
            {sense.meanings.join('; ')}
            {sense.examples[0] && (
              <ExampleSentence example={sense.examples[0]} />
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Small labels under the word: common, and JLPT level if it has one. */
function Badges({entry}: BadgesProperties) {
  const jlptLevel = isJapanese(entry) ? entry.jlptLevel : null;
  if (!entry.isCommon && jlptLevel === null) return null;

  return (
    <div className="term-badges">
      {entry.isCommon && (
        <span className="term-badge term-badge-common">Common Word</span>
      )}
      {jlptLevel !== null && (
        <span className={`term-badge ${toJlptLevelColors(jlptLevel)}`}>
          JLPT N{jlptLevel}
        </span>
      )}
    </div>
  );
}

function isJapanese(entry: DictionaryEntry): entry is JapaneseEntry {
  return 'jlptLevel' in entry;
}

/** The term with its reading above; a word written as read needs none. */
function toReadingPairs({term, reading}: DictionaryEntry): ReadingPair[] {
  return [{text: term, reading}];
}
