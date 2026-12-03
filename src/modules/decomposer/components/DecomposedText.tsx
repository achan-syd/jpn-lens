import type {Word} from '../model/types';

type DecomposedTextProps = {
  words: Word[];
};

/** The selection shown word by word, with the reading above kanji. */
export function DecomposedText({words}: DecomposedTextProps) {
  return (
    <p className="selection-card">
      {words.map((word, index) => (
        <WordText key={index} word={word} />
      ))}
    </p>
  );
}

type WordTextProps = {
  word: Word;
};

function WordText({word}: WordTextProps) {
  if (word.reading === null) return <span>{word.text}</span>;

  return (
    <ruby>
      {word.text}
      <rt className="text-reading text-muted">{word.reading}</rt>
    </ruby>
  );
}
