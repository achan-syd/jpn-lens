import type {Example} from '@/services/dictionary-search';
import {useReadingPairs} from '@/entrypoints/sidepanel/hooks/useReadingPairs';
import {ReadingText} from '@/entrypoints/sidepanel/ui/ReadingText/ReadingText';

type ExampleSentenceProperties = {
  example: Example;
};

/** The sentence with readings above kanji, and its translation below. */
export function ExampleSentence({example}: ExampleSentenceProperties) {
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
