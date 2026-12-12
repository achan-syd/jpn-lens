/** Dev only, so always false in a production build. */
const IS_DEV = import.meta.env.DEV;

/** Colors each word of the selection; turn on with WXT_HIGHLIGHT_WORDS=true in .env.local. */
export const HIGHLIGHT_WORDS =
  IS_DEV && import.meta.env.WXT_HIGHLIGHT_WORDS === 'true';
