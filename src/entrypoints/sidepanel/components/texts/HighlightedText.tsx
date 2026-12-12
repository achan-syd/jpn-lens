import type {PartOfSpeech, Word} from '@/services/decomposers';
import {ReadingParts} from './ReadingText';

type HighlightScheme = 'none' | 'byPosition' | 'byPartOfSpeech';

/** Internal setting: how HighlightedText colors its words. */
const HIGHLIGHT_SCHEME: HighlightScheme = 'byPartOfSpeech';

const HUE_STEP = 47;

const GREY = 'hsl(0 0% 85%)';

const PART_OF_SPEECH_COLORS: Record<PartOfSpeech, string | null> = {
  noun: toPaleColor(210), // blue
  pronoun: toPaleColor(180), // cyan
  verb: toPaleColor(130), // green
  adjective: toPaleColor(35), // orange
  adverb: toPaleColor(280), // purple
  adnominal: toPaleColor(160), // teal
  conjunction: toPaleColor(15), // red
  interjection: toPaleColor(300), // magenta
  prefix: toPaleColor(90), // lime
  particle: toPaleColor(340), // pink
  auxiliary: toPaleColor(60), // yellow
  number: toPaleColor(250), // indigo
  punctuation: GREY, // grey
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
    case 'byPartOfSpeech':
      return PART_OF_SPEECH_COLORS[word.partOfSpeech] ?? undefined;
  }
}

function toPaleColor(hue: number): string {
  return `hsl(${hue % 360} 80% 85%)`;
}
