/** The JMdict file; we only read the entries so far. */
export type Dictionary = {
  readonly words: readonly {readonly id: string}[];
};
