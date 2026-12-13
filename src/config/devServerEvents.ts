import type {TextSegment} from '@/services/decomposers';

/** Sent from the side panel to the dev server, which prints it in the terminal. */
export const DECOMPOSED_EVENT = 'jpn-lens:decomposed';

/** What the side panel sends: the selection and the segments it was split into. */
export type DecompositionResult = {
  readonly text: string;
  readonly segments: readonly TextSegment[];
};
