import type {TextSegment} from '@/services/decomposers';
import {toPartOfSpeechColors} from '@/entrypoints/sidepanel/hooks/partOfSpeechColors';
import {ReadingPairs} from '@/entrypoints/sidepanel/ui/ReadingText/ReadingText';

type HighlightScheme = 'none' | 'byPosition' | 'byPartOfSpeech';

/** Internal setting: how HighlightedText colors its segments. */
const HIGHLIGHT_SCHEME: HighlightScheme = 'byPartOfSpeech';

const NO_HIGHLIGHT = '';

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

function toHighlightClass(segment: TextSegment, index: number): string {
  switch (HIGHLIGHT_SCHEME) {
    case 'none':
      return NO_HIGHLIGHT;
    case 'byPosition':
      return POSITION_CLASSES[index % POSITION_CLASSES.length] ?? NO_HIGHLIGHT;
    case 'byPartOfSpeech':
      return toPartOfSpeechColors(segment);
  }
}
