import type {PartOfSpeech, Word} from '@/services/decomposers';
import {ReadingParts} from './ReadingText';

type HighlightScheme = 'none' | 'byPosition' | 'byPartOfSpeech';

/** Internal setting: how HighlightedText colors its words. */
const HIGHLIGHT_SCHEME: HighlightScheme = 'byPartOfSpeech';

const HUE_STEP = 47;

const PART_OF_SPEECH_HUES: Record<PartOfSpeech, number | null> = {
  noun: 210, // blue
  pronoun: 180, // cyan
  verb: 130, // green
  adjective: 35, // orange
  adverb: 280, // purple
  particle: 340, // pink
  auxiliary: 60, // yellow
  number: 250, // indigo
  punctuation: null, // none
  other: null, // none
};

type HighlightedTextProperties = {
  words: Word[];
};

/** DecomposedText with each word colored by the highlight scheme. */
export function HighlightedText({words}: HighlightedTextProperties) {
  return (
    <p className="leading-readings">
      {words.map((word, index) => (
        <span
          key={index}
          className="rounded-sm"
          style={{backgroundColor: toHighlightColor(word, index)}}
        >
          <ReadingParts parts={word.parts} />
        </span>
      ))}
    </p>
  );
}

/** The highlight color of a word, or undefined for none. */
function toHighlightColor(word: Word, index: number): string | undefined {
  switch (HIGHLIGHT_SCHEME) {
    case 'none':
      return undefined;
    case 'byPosition':
      return toPaleColor(index * HUE_STEP);
    case 'byPartOfSpeech': {
      const hue = PART_OF_SPEECH_HUES[word.partOfSpeech];
      return hue === null ? undefined : toPaleColor(hue);
    }
  }
}

function toPaleColor(hue: number): string {
  return `hsl(${hue % 360} 80% 85%)`;
}
