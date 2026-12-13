/** The parts of a jmdict-simplified file that we read. */
export type Jmdict = {
  readonly words: readonly JmdictWord[];
};

export type JmdictWord = {
  readonly id: string;
  readonly kanji: readonly JmdictSpelling[];
  readonly kana: readonly JmdictKana[];
  readonly sense: readonly JmdictSense[];
};

export type JmdictSpelling = {
  readonly text: string;
  readonly common: boolean;
};

export type JmdictKana = JmdictSpelling & {
  /** Kanji this reading belongs to; '*' means all. */
  readonly appliesToKanji: readonly string[];
};

export type JmdictSense = {
  readonly partOfSpeech: readonly string[];
  readonly gloss: readonly {readonly text: string}[];
  readonly examples: readonly JmdictExample[];
};

/** A Tatoeba sentence pair that uses the word in this sense. */
export type JmdictExample = {
  readonly sentences: readonly {
    readonly lang: string;
    readonly text: string;
  }[];
};
