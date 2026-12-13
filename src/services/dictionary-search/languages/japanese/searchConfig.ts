import type {PartOfSpeech} from '@/services/decomposers';

/** Words of these types are never searched: grammar and symbols, not vocabulary. */
export const DO_NOT_SEARCH: readonly PartOfSpeech[] = [
  'particle',
  'auxiliary',
  'noun.number',
  'punctuation',
  'other',
];
