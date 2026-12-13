/** Each part of speech and its kinds, e.g. noun → common, proper. */
const KINDS_BY_PARENT = {
  noun: ['common', 'proper', 'pronoun', 'number', 'suru'],
  verb: [],
  adjective: ['i', 'na'],
  adverb: [],
  particle: [],
  auxiliary: [],
  prefix: [],
  adnominal: [],
  conjunction: [],
  interjection: [],
  punctuation: [],
  other: [],
} as const;

type Parent = keyof typeof KINDS_BY_PARENT;

/** A parent like 'noun', or one of its kinds like 'noun.common'. Compare with isKindOf, not ===. */
export type PartOfSpeech = {
  [P in Parent]: P | `${P}.${(typeof KINDS_BY_PARENT)[P][number]}`;
}[Parent];

/** The parent without its kind, e.g. 'noun.common' → 'noun'. */
export function toParent(partOfSpeech: PartOfSpeech): Parent {
  const [parent] = partOfSpeech.split('.');
  if (!isParent(parent)) {
    throw new Error(`Unknown part of speech: ${partOfSpeech}`);
  }
  return parent;
}

function isParent(value: string | undefined): value is Parent {
  return value !== undefined && Object.hasOwn(KINDS_BY_PARENT, value);
}

/** Is it this part of speech or one of its kinds? e.g. 'noun.common' is a 'noun'. */
export function isKindOf(
  partOfSpeech: PartOfSpeech,
  kind: PartOfSpeech,
): boolean {
  return partOfSpeech === kind || partOfSpeech.startsWith(`${kind}.`);
}
