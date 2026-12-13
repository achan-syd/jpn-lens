type Features = {
  /** Colors each segment of the selection by its part of speech. */
  readonly highlightDecomposition: boolean;
  /** Logs each selection's decomposed segments to the console. */
  readonly logDecomposition: boolean;
};

/** Which features each mode has. Production is what customers get. */
export const FEATURES = {
  development: {highlightDecomposition: true, logDecomposition: true},
  staging: {highlightDecomposition: false, logDecomposition: false},
  production: {highlightDecomposition: false, logDecomposition: false},
} as const satisfies Record<string, Features>;

type Mode = keyof typeof FEATURES;

/** The features of a mode; an unknown mode gets production's. */
export function getFeatures(mode: string): Features {
  return mode in FEATURES ? FEATURES[mode as Mode] : FEATURES.production;
}
