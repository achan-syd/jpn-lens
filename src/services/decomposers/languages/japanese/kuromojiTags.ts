import type {IpadicFeatures} from '@patdx/kuromoji';
import type {PartOfSpeech} from '../../model/partOfSpeech';

/** One piece of text kuromoji split out, with its part of speech. */
export type Token = IpadicFeatures;

/** kuromoji's part-of-speech tags, named in English. */
export const TAG = {
  noun: '名詞',
  generalNoun: '一般',
  suruNoun: 'サ変接続',
  properNoun: '固有名詞',
  numberNoun: '数',
  pronounNoun: '代名詞',
  suffixNoun: '接尾',

  iAdjective: '形容詞',
  naAdjective: '形容動詞語幹',

  verb: '動詞',
  auxiliaryVerb: '助動詞',

  particle: '助詞',
  teParticle: '接続助詞',

  adverb: '副詞',
  adnominal: '連体詞',
  conjunction: '接続詞',
  interjection: '感動詞',
  prefix: '接頭詞',
  symbol: '記号',
  dependent: '非自立',
} as const;

/** Main tags mapped to our language-agnostic parts of speech. */
const PART_OF_SPEECH_BY_TAG: Partial<Record<string, PartOfSpeech>> = {
  [TAG.noun]: 'noun',
  [TAG.verb]: 'verb',
  [TAG.iAdjective]: 'adjective.i',
  [TAG.adverb]: 'adverb',
  [TAG.adnominal]: 'adnominal',
  [TAG.conjunction]: 'conjunction',
  [TAG.interjection]: 'interjection',
  [TAG.prefix]: 'prefix',
  [TAG.particle]: 'particle',
  [TAG.auxiliaryVerb]: 'auxiliary',
  [TAG.symbol]: 'punctuation',
};

/** Noun sub-tags that mean something more specific than "noun". */
const PART_OF_SPEECH_BY_NOUN_TAG: Partial<Record<string, PartOfSpeech>> = {
  [TAG.generalNoun]: 'noun.common',
  [TAG.properNoun]: 'noun.proper',
  [TAG.numberNoun]: 'noun.number',
  [TAG.pronounNoun]: 'noun.pronoun',
  [TAG.suruNoun]: 'noun.suru',
  [TAG.naAdjective]: 'adjective.na',
};

/** Translate a token's kuromoji tags into a PartOfSpeech. */
export function toPartOfSpeech(token: Token): PartOfSpeech {
  const isNoun = token.pos === TAG.noun;
  const nounSubtype = isNoun
    ? PART_OF_SPEECH_BY_NOUN_TAG[token.pos_detail_1]
    : undefined;
  return nounSubtype ?? PART_OF_SPEECH_BY_TAG[token.pos] ?? 'other';
}
