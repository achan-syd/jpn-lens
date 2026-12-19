import type {ReadingPair} from '@/services/decomposers';
import type {
  DictionaryEntry,
  Example as ExampleSentence,
} from '@/services/dictionary-search';
import {useReadingPairs} from '../../hooks/useReadingPairs';
import {ReadingText} from './ReadingText';

type DetailedEntryProperties = {
  entry: DictionaryEntry;
};

/** The whole entry: the word, a common badge, then every definition. */
export function DetailedEntry({entry}: DetailedEntryProperties) {
  return (
    <div>
      <div className="term-word-detailed">
        <ReadingText readingPairs={toReadingPairs(entry)} />
      </div>
      {entry.isCommon && <p className="term-badge">Common word</p>}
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
