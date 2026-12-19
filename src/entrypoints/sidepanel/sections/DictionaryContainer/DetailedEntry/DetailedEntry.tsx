import type {ReadingPair} from '@/services/decomposers';
import type {
  DictionaryEntry,
  Example as ExampleSentence,
  JapaneseEntry,
} from '@/services/dictionary-search';
import {toJlptLevelColors} from '@/entrypoints/sidepanel/hooks/jlptLevelColors';
import {useReadingPairs} from '@/entrypoints/sidepanel/hooks/useReadingPairs';
import {ReadingText} from '@/entrypoints/sidepanel/ui/ReadingText/ReadingText';

type DetailedEntryProperties = {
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
            {sense.examples[0] && <Example example={sense.examples[0]} />}
          </li>
        ))}
      </ol>
    </div>
  );
}

type BadgesProperties = {
  entry: DictionaryEntry;
};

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

type ExampleProperties = {
  example: ExampleSentence;
};

/** The sentence with readings above kanji, and its translation below. */
function Example({example}: ExampleProperties) {
  const readingPairs = useReadingPairs(example.text);
  return (
    <div className="term-example">
      {readingPairs.length === 0 ? (
        <p>{example.text}</p>
      ) : (
        <ReadingText readingPairs={readingPairs} />
      )}
      <p>{example.translation}</p>
    </div>
  );
}

/** The term with its reading above; a word written as read needs none. */
function toReadingPairs({term, reading}: DictionaryEntry): ReadingPair[] {
  return [{text: term, reading}];
}
