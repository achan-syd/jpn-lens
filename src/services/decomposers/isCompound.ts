import type {CompoundSegment, TextSegment} from './model/types';

/** Is the segment built from smaller segments, so it has components? */
export function isCompound(segment: TextSegment): segment is CompoundSegment {
  return 'components' in segment;
}
