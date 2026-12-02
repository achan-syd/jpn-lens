import type {Word} from '../model/types';

type DecomposedTextProps = {
  words: Word[];
};

/** The selection shown word by word; each word is its own span. */
export function DecomposedText({words}: DecomposedTextProps) {
  return (
    <p className="mt-4 rounded-card border border-border bg-surface-muted p-4 text-lg leading-relaxed">
      {words.map((word, index) => (
        <span key={index}>{word.text}</span>
      ))}
    </p>
  );
}
