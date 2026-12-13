import type {PartOfSpeech} from '../../model/partOfSpeech';

/** One piece of text sudachi split out, as the tokenizer returns it. */
export type Token = {
  readonly surface: string;
  /** Part-of-speech tags, most general first, e.g. 名詞, 普通名詞, 一般. */
  readonly poses: readonly string[];
  /** The katakana reading of the surface. */
  readonly reading_form: string;
  readonly dictionary_form: string;
};

/** The verb する, "to do", which turns nouns like 勉強 into verbs. */
export const SURU_VERB = 'する';

/** What sudachi writes when a tag has no value. */
const PLACEHOLDER = '*';

/** sudachi's part-of-speech tags, named in English. */
export const TAG = {
  noun: '名詞',
  pronoun: '代名詞',
  commonNoun: '普通名詞',
  properNoun: '固有名詞',
  numberNoun: '数詞',
  suruNoun: 'サ変',

  iAdjective: '形容詞',
  naAdjective: '形状詞',
  auxiliaryStem: '助動詞語幹',

  verb: '動詞',
  auxiliaryVerb: '助動詞',
  dependent: '非自立可能',
  continuativeForm: '連用形',

  particle: '助詞',
  conjunctiveParticle: '接続助詞',

  adverb: '副詞',
  adnominal: '連体詞',
  conjunction: '接続詞',
  interjection: '感動詞',
  prefix: '接頭辞',
  suffix: '接尾辞',
  nounLikeSuffix: '名詞的',
  iAdjectiveLikeSuffix: '形容詞的',
  naAdjectiveLikeSuffix: '形状詞的',
  verbLikeSuffix: '動詞的',
  symbol: '補助記号',
  otherSymbol: '記号',
} as const;

/** Main tags mapped to our language-agnostic parts of speech. */
const PART_OF_SPEECH_BY_TAG: Partial<Record<string, PartOfSpeech>> = {
  [TAG.pronoun]: 'noun.pronoun',
  [TAG.iAdjective]: 'adjective.i',
  [TAG.verb]: 'verb',
  [TAG.auxiliaryVerb]: 'auxiliary',
  [TAG.particle]: 'particle',
  [TAG.adverb]: 'adverb',
  [TAG.adnominal]: 'adnominal',
  [TAG.conjunction]: 'conjunction',
  [TAG.interjection]: 'interjection',
  [TAG.prefix]: 'prefix',
  [TAG.symbol]: 'punctuation',
  [TAG.otherSymbol]: 'punctuation',
};

/** Suffixes take the part of speech they act like, e.g. にくい in 読みにくい is an adjective. */
const PART_OF_SPEECH_BY_SUFFIX_TAG: Partial<Record<string, PartOfSpeech>> = {
  [TAG.nounLikeSuffix]: 'noun.common',
  [TAG.iAdjectiveLikeSuffix]: 'adjective.i',
  [TAG.naAdjectiveLikeSuffix]: 'adjective.na',
  [TAG.verbLikeSuffix]: 'verb',
};

/** The first tag, e.g. 名詞. */
export function getPos(token: Token): string {
  return getTag(token, 0);
}

/** The second tag, e.g. 普通名詞. */
export function getSubPos(token: Token): string {
  return getTag(token, 1);
}

function getDetailPos(token: Token): string {
  return getTag(token, 2);
}

function getTag(token: Token, index: number): string {
  return token.poses[index] ?? PLACEHOLDER;
}

/** Is it a noun, or a suffix that acts like one, e.g. 館 in 図書館? */
export function isNounLike(token: Token): boolean {
  const isNoun = getPos(token) === TAG.noun;
  const isNounSuffix =
    getPos(token) === TAG.suffix && getSubPos(token) === TAG.nounLikeSuffix;
  return isNoun || isNounSuffix;
}

/** Is it a noun that takes する, e.g. 勉強? */
export function isSuruNoun(token: Token): boolean {
  return getDetailPos(token).startsWith(TAG.suruNoun);
}

/** Is it the stem form that other verbs attach to, e.g. 盛り in 盛り付ける? */
export function isContinuativeForm(token: Token): boolean {
  return getTag(token, 5).startsWith(TAG.continuativeForm);
}

/** Is it one of the verbs する, "to do"? */
export function isSuruVerb(token: Token): boolean {
  return token.dictionary_form === SURU_VERB;
}

/** Translate a token's sudachi tags into a PartOfSpeech. */
export function toPartOfSpeech(token: Token): PartOfSpeech {
  const pos = getPos(token);
  if (pos === TAG.noun) return toNounKind(token);
  if (pos === TAG.naAdjective) return toNaAdjectiveKind(token);
  if (pos === TAG.suffix) {
    return PART_OF_SPEECH_BY_SUFFIX_TAG[getSubPos(token)] ?? 'other';
  }
  return PART_OF_SPEECH_BY_TAG[pos] ?? 'other';
}

function toNounKind(token: Token): PartOfSpeech {
  const subPos = getSubPos(token);
  if (subPos === TAG.properNoun) return 'noun.proper';
  if (subPos === TAG.numberNoun) return 'noun.number';
  if (subPos !== TAG.commonNoun) return 'noun';
  return isSuruNoun(token) ? 'noun.suru' : 'noun.common';
}

/** 形状詞 is a na-adjective, except the stem of an auxiliary like よう. */
function toNaAdjectiveKind(token: Token): PartOfSpeech {
  return getSubPos(token) === TAG.auxiliaryStem ? 'auxiliary' : 'adjective.na';
}

/** The dictionary form, or the surface for words sudachi doesn't know. */
export function toDictionaryForm(token: Token): string {
  return token.dictionary_form === '' ? token.surface : token.dictionary_form;
}

/** Is it punctuation or another symbol, e.g. 、 or ”? */
export function isSymbol(token: Token): boolean {
  return getPos(token) === TAG.symbol || getPos(token) === TAG.otherSymbol;
}

/** The katakana reading; symbols and words sudachi doesn't know read as written. */
export function toReading(token: Token): string {
  const hasReading = token.reading_form !== '' && !isSymbol(token);
  return hasReading ? token.reading_form : token.surface;
}
