import {toReadingPairs, type ReadingPair} from '@/services/decomposers';
import {useDecomposition} from './useDecomposition';

/** The reading pairs of `text`; empty until the dictionary has loaded. */
export function useReadingPairs(text: string): ReadingPair[] {
  return toReadingPairs(useDecomposition(text));
}
