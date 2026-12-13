import type {PartOfSpeech, TextSegment} from '@/services/decomposers';
import {ReadingPairs} from './ReadingText';

type HighlightScheme = 'none' | 'byPosition' | 'byPartOfSpeech';

/** Internal setting: how HighlightedText colors its segments. */
const HIGHLIGHT_SCHEME: HighlightScheme = 'byPartOfSpeech';

const NO_HIGHLIGHT = '';

/** Full class names, so Tailwind can find them. */
const PART_OF_SPEECH_CLASSES: Record<PartOfSpeech, string> = {
  noun: 'bg-blue-200',
  compoundNoun: 'bg-violet-200',
  properNoun: 'bg-sky-200 border-b-2 border-sky-500',
  pronoun: 'bg-cyan-200',
  verb: 'bg-green-200',
  adjective: 'bg-orange-200',
  adverb: 'bg-purple-200',
  adnominal: 'bg-teal-200',
  conjunction: 'bg-red-200',
  interjection: 'bg-fuchsia-200',
  prefix: 'bg-lime-200',
  particle: 'bg-pink-200',
  auxiliary: 'bg-yellow-200',
  number: 'bg-indigo-200',
  punctuation: 'bg-gray-200',
  other: NO_HIGHLIGHT,
};

const POSITION_CLASSES = [
  'bg-red-200',
  'bg-orange-200',
  'bg-yellow-200',
  'bg-green-200',
  'bg-teal-200',
  'bg-blue-200',
  'bg-purple-200',
  'bg-pink-200',
];

type HighlightedTextProperties = {
  segments: TextSegment[];
};

/** DecomposedText with each segment colored by the highlight scheme. */
export function HighlightedText({segments}: HighlightedTextProperties) {
  return (
    <p className="leading-readings">
      {segments.map((segment, index) => (
        <span
          key={index}
          className={`rounded-sm ${toHighlightClass(segment, index)}`}
        >
          <ReadingPairs readingPairs={segment.readingPairs} />
        </span>
      ))}
    </p>
  );
}

/** The background class of a segment. */
function toHighlightClass(segment: TextSegment, index: number): string {
  switch (HIGHLIGHT_SCHEME) {
    case 'none':
      return NO_HIGHLIGHT;
    case 'byPosition':
      return POSITION_CLASSES[index % POSITION_CLASSES.length] ?? NO_HIGHLIGHT;
    case 'byPartOfSpeech':
      return PART_OF_SPEECH_CLASSES[segment.partOfSpeech];
  }
}
