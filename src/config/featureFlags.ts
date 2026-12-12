// Set from features.ts at build time (see wxt.config.ts), so a feature that
// is off is removed from the build.
declare const __HIGHLIGHT_DECOMPOSITION__: boolean;

export const HIGHLIGHT_DECOMPOSITION = __HIGHLIGHT_DECOMPOSITION__;
