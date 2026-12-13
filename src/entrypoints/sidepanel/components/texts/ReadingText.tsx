import type {CSSProperties} from 'react';
import type {ReadingPair} from '@/services/decomposers';

type ReadingTextProperties = {
  readingPairs: readonly ReadingPair[];
};

type ReadingPairsProperties = {
  readingPairs: readonly ReadingPair[];
};

/** Text with readings above kanji; sized by its parent's font size. */
export function ReadingText({readingPairs}: ReadingTextProperties) {
  return (
    <p className="leading-readings">
      <ReadingPairs readingPairs={readingPairs} />
    </p>
  );
}

/** The reading pairs, inline so a parent can wrap them. */
export function ReadingPairs({readingPairs}: ReadingPairsProperties) {
  return readingPairs.map((pair, index) =>
    pair.reading === null ? (
      <span key={index}>{pair.text}</span>
    ) : (
      <ReadingPair key={index} text={pair.text} reading={pair.reading} />
    ),
  );
}

/** A ReadingPair that has a reading. */
type ReadingPairProperties = ReadingPair & {reading: string};

/** Kanji with its reading (furigana) shown above. */
function ReadingPair({text, reading}: ReadingPairProperties) {
  return (
    <span className="reading-pair" style={toLengthVariables(text, reading)}>
      <span className="kanji-reading">{reading}</span>
      {text}
    </span>
  );
}

/** Lengths the CSS compares to pad the sides when the reading is wider. */
function toLengthVariables(text: string, reading: string): CSSProperties {
  return {
    '--kanji-length': countCharacters(text),
    '--reading-length': countCharacters(reading),
  } as CSSProperties;
}

/** Counts 𠮷 as one character, where `.length` would count two. */
function countCharacters(text: string): number {
  return [...text].length;
}
