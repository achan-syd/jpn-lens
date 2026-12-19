/** Each sentence as [Japanese, English]. */
export type Sentences = readonly (readonly [string, string])[];

/** Each "word|reading" or "word" with the numbers of its sentences. */
export type SentenceIndex = Readonly<Record<string, readonly number[]>>;

export type Corpus = {
  readonly sentences: Sentences;
  readonly index: SentenceIndex;
};
