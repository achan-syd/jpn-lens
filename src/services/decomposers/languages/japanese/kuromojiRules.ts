/**
 * @file Splits Japanese text into segments using kuromoji's tokens.
 *
 * Call hierarchy:
 *
 * ```
 * decompose
 * ├── groupTokensBySegment
 * │   └── startsNewSegment
 * │       └── joinsPreviousSegment
 * │           ├── followsPrefix
 * │           ├── isGrammarEnding
 * │           │   └── isHelper
 * │           ├── isSuffix
 * │           ├── formsSuruVerb
 * │           └── formsCompoundNoun
 * └── toTextSegment
 *     ├── toPlainSegment
 *     │   ├── findStemIndex (uses isGrammarEnding)
 *     │   ├── toSegmentPartOfSpeech
 *     │   ├── joinText
 *     │   ├── toDictionaryForm
 *     │   ├── joinReading
 *     │   │   └── toTokenReading
 *     │   └── addFurigana (readings.ts)
 *     └── toCompoundNoun (calls toTextSegment for each token)
 * ```
 */

import type {
  CompoundNoun,
  LanguageTextRules,
  PartOfSpeech,
  TextSegment,
} from '../../model/types';
import {TAG, toPartOfSpeech, type Token} from './kuromojiTags';
import {addFurigana} from './readings';

/** Anything that splits Japanese into tokens, like kuromoji's tokenizer. */
export interface JapaneseTokenizer {
  tokenize(text: string): Token[];
}

/** The verb する, "to do", which turns nouns like 勉強 into verbs. */
export const SURU_VERB = 'する';

/** What kuromoji writes when it doesn't know a value, e.g. an unknown word's reading. */
const KUROMOJI_PLACEHOLDER = '*';

/** Splits text into dictionary words with kuromoji. */
export class KuromojiJapaneseRules implements LanguageTextRules {
  constructor(private readonly tokenizer: JapaneseTokenizer) {}

  /** Split text into segments, in order. */
  decompose(text: string): TextSegment[] {
    const tokens = this.tokenizer.tokenize(text);
    return groupTokensBySegment(tokens).map(toTextSegment);
  }
}

/** Group tokens into segments, e.g. 食べ + まし + た → 食べました. */
function groupTokensBySegment(tokens: Token[]): Token[][] {
  const groups: Token[][] = [];
  tokens.forEach((token, index) => {
    const currentGroup = groups.at(-1);
    if (currentGroup && !startsNewSegment(token, tokens[index - 1])) {
      currentGroup.push(token);
    } else {
      groups.push([token]);
    }
  });
  return groups;
}

/** Is this token the start of a new segment? The first token always is. */
function startsNewSegment(
  token: Token,
  previousToken: Token | undefined,
): boolean {
  return !previousToken || !joinsPreviousSegment(token, previousToken);
}

/** Does this token attach to the segment before it? */
function joinsPreviousSegment(token: Token, previousToken: Token): boolean {
  return (
    followsPrefix(previousToken) ||
    isGrammarEnding(token) ||
    isSuffix(token) ||
    formsSuruVerb(token, previousToken) ||
    formsCompoundNoun(token, previousToken)
  );
}

/** Does it come after a prefix, e.g. 茶 after お? */
function followsPrefix(previousToken: Token): boolean {
  return previousToken.pos === TAG.prefix;
}

/** Is it a grammar ending like ました, いる in している, or て? */
function isGrammarEnding(token: Token): boolean {
  return (
    token.pos === TAG.auxiliaryVerb ||
    isHelper(token) ||
    token.pos_detail_1 === TAG.teParticle
  );
}

/** Is it a helper like いる in している or にくい in 読みにくい, not a noun like こと? */
function isHelper(token: Token): boolean {
  return token.pos_detail_1 === TAG.dependent && token.pos !== TAG.noun;
}

/** Is it a suffix, e.g. 人 in アメリカ人? */
function isSuffix(token: Token): boolean {
  return token.pos_detail_1 === TAG.suffixNoun;
}

/** Does it turn the noun before it into a verb, e.g. 勉強 + する? */
function formsSuruVerb(token: Token, previousToken: Token): boolean {
  return (
    token.basic_form === SURU_VERB &&
    previousToken.pos_detail_1 === TAG.suruNoun
  );
}

/** Is it a noun joined to the noun before it, e.g. 日本 + 語? */
function formsCompoundNoun(token: Token, previousToken: Token): boolean {
  return token.pos === TAG.noun && previousToken.pos === TAG.noun;
}

/** Turn one segment's tokens into a TextSegment; a compound noun also gets its components. */
function toTextSegment(tokens: Token[]): TextSegment {
  const segment = toPlainSegment(tokens);
  if (segment.partOfSpeech !== 'compoundNoun') return segment;
  return toCompoundNoun(segment, tokens);
}

/** A compound noun with one component per token, e.g. 総合 + 情報 + サイト. */
function toCompoundNoun(segment: TextSegment, tokens: Token[]): CompoundNoun {
  const components = tokens.map(token => toTextSegment([token]));
  return {
    ...segment,
    partOfSpeech: 'compoundNoun',
    readingPairs: components.flatMap(component => component.readingPairs),
    components,
  };
}

/** Turn one segment's tokens into a TextSegment, e.g. 食べました → 食べる, verb. */
function toPlainSegment(tokens: Token[]): TextSegment {
  const stemIndex = findStemIndex(tokens);
  const stem = tokens[stemIndex];
  if (!stem) throw new Error('A segment needs at least one token');

  const text = joinText(tokens);
  const tokensBeforeStem = tokens.slice(0, stemIndex);
  return {
    text,
    dictionaryForm: joinText(tokensBeforeStem) + toDictionaryForm(stem),
    readingPairs: addFurigana(text, joinReading(tokens)),
    partOfSpeech: toSegmentPartOfSpeech(tokens, stem),
  };
}

/** The stem's part of speech; a segment of several nouns is a compound noun. */
function toSegmentPartOfSpeech(tokens: Token[], stem: Token): PartOfSpeech {
  const partOfSpeech = toPartOfSpeech(stem);
  const nounCount = tokens.filter(token => token.pos === TAG.noun).length;
  const isCompound = partOfSpeech === 'noun' && nounCount > 1;
  return isCompound ? 'compoundNoun' : partOfSpeech;
}

/** The last token that carries meaning, e.g. 食べ in 食べました. */
function findStemIndex(tokens: Token[]): number {
  const lastStemIndex = tokens.findLastIndex(token => !isGrammarEnding(token));
  return Math.max(lastStemIndex, 0); // only endings, e.g. ます alone
}

/** The tokens' text as it appears on the page. */
function joinText(tokens: Token[]): string {
  return tokens.map(token => token.surface_form).join('');
}

/** kuromoji writes * for words missing from its dictionary. */
function toDictionaryForm(token: Token): string {
  const isUnknown = token.basic_form === KUROMOJI_PLACEHOLDER;
  return isUnknown ? token.surface_form : token.basic_form;
}

/** The tokens' reading in katakana, as kuromoji gives it. */
function joinReading(tokens: Token[]): string {
  return tokens.map(toTokenReading).join('');
}

/** kuromoji's katakana reading, or the text itself for unknown words. */
function toTokenReading(token: Token): string {
  const {reading} = token;
  const isKnown = reading !== undefined && reading !== KUROMOJI_PLACEHOLDER;
  return isKnown ? reading : token.surface_form;
}
