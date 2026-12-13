/**
 * @file Splits Japanese text into segments using sudachi's tokens.
 *
 * Call hierarchy:
 *
 * ```
 * decompose
 * ├── groupTokensBySegment
 * │   └── joinsPreviousSegment
 * │       ├── joinsWithoutCompoundVerb
 * │       │   ├── followsPrefix
 * │       │   ├── isGrammarEnding
 * │       │   │   └── isHelper
 * │       │   ├── isSuffix
 * │       │   ├── formsSuruVerb
 * │       │   └── formsCompoundNoun
 * │       └── formsCompoundVerb
 * └── toTextSegment
 *     ├── toPlainSegment
 *     │   ├── findStemIndex (uses isGrammarEnding)
 *     │   ├── joinText
 *     │   ├── toDictionaryForm (sudachiTags.ts)
 *     │   ├── joinReading (uses toReading)
 *     │   └── addFurigana (readings.ts)
 *     ├── toComponents (calls toTextSegment for each part)
 *     │   ├── isCompoundNoun
 *     │   └── groupTokensBySegment (without formsCompoundVerb)
 *     └── toCompoundSegment
 * ```
 */

import {isKindOf} from '../../model/partOfSpeech';
import type {
  CompoundSegment,
  LanguageTextRules,
  TextSegment,
} from '../../model/types';
import {addFurigana} from './readings';
import {
  TAG,
  getPos,
  getSubPos,
  isContinuativeForm,
  isNounLike,
  isSymbol,
  isSuruNoun,
  isSuruVerb,
  toDictionaryForm,
  toPartOfSpeech,
  toReading,
  type Token,
} from './sudachiTags';

/** Anything that splits Japanese into tokens, like sudachi's tokenizer. */
export interface JapaneseTokenizer {
  tokenize(text: string): Token[];
}

/** Splits text into dictionary words with sudachi. */
export class SudachiJapaneseRules implements LanguageTextRules {
  constructor(private readonly tokenizer: JapaneseTokenizer) {}

  decompose(text: string): TextSegment[] {
    const tokens = this.tokenizer.tokenize(text);
    return groupTokensBySegment(tokens).map(toTextSegment);
  }
}

/** Group tokens into segments, e.g. 食べ + まし + た → 食べました. */
function groupTokensBySegment(
  tokens: Token[],
  joins: Joins = joinsPreviousSegment,
): Token[][] {
  const groups: Token[][] = [];
  tokens.forEach((token, index) => {
    const currentGroup = groups.at(-1);
    const previousToken = tokens[index - 1];
    if (currentGroup && previousToken && joins(token, previousToken)) {
      currentGroup.push(token);
    } else {
      groups.push([token]);
    }
  });
  return groups;
}

/** Says whether a token attaches to the one before it. */
type Joins = (token: Token, previousToken: Token) => boolean;

/** Does this token attach to the segment before it? */
function joinsPreviousSegment(token: Token, previousToken: Token): boolean {
  return (
    joinsWithoutCompoundVerb(token, previousToken) ||
    formsCompoundVerb(token, previousToken)
  );
}

/** Everything that joins tokens except compound verbs, which are split again into components. */
function joinsWithoutCompoundVerb(token: Token, previousToken: Token): boolean {
  return (
    followsPrefix(previousToken) ||
    isGrammarEnding(token, previousToken) ||
    isSuffix(token, previousToken) ||
    formsSuruVerb(token, previousToken) ||
    formsCompoundNoun(token, previousToken)
  );
}

/** Does it come after a prefix, e.g. 茶 after お? */
function followsPrefix(previousToken: Token): boolean {
  return getPos(previousToken) === TAG.prefix;
}

/** Is it a grammar ending like ました, いる in している, or て? */
function isGrammarEnding(token: Token, previousToken?: Token): boolean {
  return (
    getPos(token) === TAG.auxiliaryVerb ||
    isHelper(token, previousToken) ||
    isConjugatingParticle(token, previousToken)
  );
}

/** Particles that act like part of a verb's conjugation, e.g. て in 食べて. */
const CONJUGATING_PARTICLES = ['て', 'で', 'ば', 'ながら'];

/** The particles that make the te-form, e.g. 食べて or 飲んで. */
const TE_PARTICLES = ['て', 'で'];

/** Is it a particle like て that attaches to a verb or adjective, not to another particle? */
function isConjugatingParticle(token: Token, previousToken?: Token): boolean {
  return (
    getSubPos(token) === TAG.conjunctiveParticle &&
    CONJUGATING_PARTICLES.includes(token.dictionary_form) &&
    previousToken !== undefined &&
    getPos(previousToken) !== TAG.particle
  );
}

/** Is it a helper like いる in している or ない in 難しくない? する is a verb of its own. */
function isHelper(token: Token, previousToken?: Token): boolean {
  if (previousToken === undefined || getSubPos(token) !== TAG.dependent) {
    return false;
  }
  if (isSuruVerb(token)) return false;
  if (getPos(token) === TAG.verb) return followsTeForm(previousToken);
  if (getPos(token) === TAG.iAdjective) return followsPredicate(previousToken);
  return false;
}

/** Sudachi marks every 行く or ある as a possible helper, but it only is one after て, as in している. */
function followsTeForm(previousToken: Token): boolean {
  return (
    getSubPos(previousToken) === TAG.conjunctiveParticle &&
    TE_PARTICLES.includes(previousToken.dictionary_form)
  );
}

/** A helper adjective like ない follows the adjective or ending before it, as in 難しくない. */
function followsPredicate(previousToken: Token): boolean {
  const pos = getPos(previousToken);
  return (
    followsTeForm(previousToken) ||
    pos === TAG.iAdjective ||
    pos === TAG.auxiliaryVerb
  );
}

/** Is it a suffix of the word before it, e.g. 人 in アメリカ人? A symbol has no suffix. */
function isSuffix(token: Token, previousToken: Token): boolean {
  return getPos(token) === TAG.suffix && !isSymbol(previousToken);
}

/** Does it turn the noun before it into a verb, e.g. 勉強 + する? */
function formsSuruVerb(token: Token, previousToken: Token): boolean {
  return isSuruVerb(token) && isSuruNoun(previousToken);
}

/** Is it a noun joined to the noun before it, e.g. 日本 + 語? */
function formsCompoundNoun(token: Token, previousToken: Token): boolean {
  return getPos(token) === TAG.noun && getPos(previousToken) === TAG.noun;
}

/** Is it a verb joined to the verb stem before it, e.g. 付ける in 盛り付ける? */
function formsCompoundVerb(token: Token, previousToken: Token): boolean {
  return (
    getPos(token) === TAG.verb &&
    getPos(previousToken) === TAG.verb &&
    isContinuativeForm(previousToken)
  );
}

/** Turn one segment's tokens into a TextSegment; a compound also gets its components. */
function toTextSegment(tokens: Token[]): TextSegment {
  const segment = toPlainSegment(tokens);
  const components = toComponents(segment, tokens);
  return components ? toCompoundSegment(segment, components) : segment;
}

/** The parts of a compound noun or verb, or null if the segment isn't a compound. */
function toComponents(
  segment: TextSegment,
  tokens: Token[],
): TextSegment[] | null {
  if (isCompoundNoun(segment, tokens)) {
    return tokens.map(token => toTextSegment([token]));
  }
  const parts = groupTokensBySegment(tokens, joinsWithoutCompoundVerb);
  if (parts.length > 1 && isKindOf(segment.partOfSpeech, 'verb')) {
    return parts.map(toTextSegment);
  }
  return null;
}

/** Is it a noun made of several nouns, e.g. 総合 + 情報 + サイト? */
function isCompoundNoun(segment: TextSegment, tokens: Token[]): boolean {
  const nounCount = tokens.filter(isNounLike).length;
  return isKindOf(segment.partOfSpeech, 'noun') && nounCount > 1;
}

/** A compound made of its components; it reads as they do. */
function toCompoundSegment(
  segment: TextSegment,
  components: TextSegment[],
): CompoundSegment {
  return {
    ...segment,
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
    partOfSpeech: toPartOfSpeech(stem),
  };
}

/** The last token that carries meaning, e.g. 食べ in 食べました. */
function findStemIndex(tokens: Token[]): number {
  const lastStemIndex = tokens.findLastIndex(
    (token, index) => !isGrammarEnding(token, tokens[index - 1]),
  );
  return Math.max(lastStemIndex, 0); // only endings, e.g. ます alone
}

function joinText(tokens: Token[]): string {
  return tokens.map(token => token.surface).join('');
}

/** The tokens' reading in katakana. */
function joinReading(tokens: Token[]): string {
  return tokens.map(toReading).join('');
}
