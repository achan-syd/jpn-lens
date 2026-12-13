import {
  isCompound,
  toParent,
  type PartOfSpeech,
  type TextSegment,
} from '@/services/decomposers';

const NO_HIGHLIGHT = '';

/** Full class names, so Tailwind can find them. A kind without its own class uses its parent's. */
const PART_OF_SPEECH_CLASSES: Partial<Record<PartOfSpeech, string>> = {
  noun: 'bg-blue-200',
  'noun.proper': 'bg-sky-200 border-b-2 border-sky-500',
  'noun.pronoun': 'bg-cyan-200',
  'noun.number': 'bg-indigo-200',
  verb: 'bg-green-200',
  adjective: 'bg-orange-200',
  adverb: 'bg-purple-200',
  adnominal: 'bg-teal-200',
  conjunction: 'bg-red-200',
  interjection: 'bg-fuchsia-200',
  prefix: 'bg-lime-200',
  particle: 'bg-pink-200',
  auxiliary: 'bg-yellow-200',
  punctuation: 'bg-gray-200',
};

const COMPOUND_CLASS = 'bg-violet-200';

/** The class of the segment's part of speech, or violet if it is a compound. */
export function toPartOfSpeechClass(segment: TextSegment): string {
  if (isCompound(segment)) return COMPOUND_CLASS;
  const {partOfSpeech} = segment;
  return (
    PART_OF_SPEECH_CLASSES[partOfSpeech] ??
    PART_OF_SPEECH_CLASSES[toParent(partOfSpeech)] ??
    NO_HIGHLIGHT
  );
}
