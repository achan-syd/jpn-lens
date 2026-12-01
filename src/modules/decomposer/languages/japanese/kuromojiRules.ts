import type {IpadicFeatures} from '@patdx/kuromoji';
import type {LanguageTextRules, SelectionSize} from '../../model/types';
import {containsJapanese} from './scriptPattern';

/** One piece of text kuromoji split out, with its part of speech. */
type Token = IpadicFeatures;

/** Anything that splits Japanese into tokens, like kuromoji's tokenizer. */
export interface JapaneseTokenizer {
  tokenize(text: string): Token[];
}

/** kuromoji's part-of-speech tags, named in English. */
const TAG = {
  noun: '名詞',
  prefix: '接頭詞',
  auxiliary: '助動詞',
  helper: '非自立',
  suffix: '接尾',
  teParticle: '接続助詞',
  suruNoun: 'サ変接続',
} as const;

/** The verb する, "to do", which turns nouns like 勉強 into verbs. */
const SURU_VERB = 'する';

/** Classifies text by counting the dictionary words kuromoji finds in it. */
export class KuromojiJapaneseRules implements LanguageTextRules {
  readonly language = 'ja';

  constructor(private readonly tokenizer: JapaneseTokenizer) {}

  isWrittenIn(text: string): boolean {
    return containsJapanese(text);
  }

  classify(text: string): SelectionSize {
    const tokens = this.tokenizer.tokenize(text);
    const wordStarts = tokens.filter((token, index) =>
      startsNewWord(token, tokens[index - 1]),
    );
    return wordStarts.length === 1 ? 'word' : 'passage';
  }
}

/** Is this token the start of a new word? The first token always is. */
function startsNewWord(token: Token, previous: Token | undefined): boolean {
  return !previous || !joinsPreviousWord(token, previous);
}

/** Does this token attach to the word before it? */
function joinsPreviousWord(token: Token, previous: Token): boolean {
  return (
    previous.pos === TAG.prefix || // お + 茶
    token.pos === TAG.auxiliary || // 食べ + ました
    token.pos_detail_1 === TAG.helper || // して + いる
    token.pos_detail_1 === TAG.suffix || // アメリカ + 人
    token.pos_detail_1 === TAG.teParticle || // し + て
    isSuruVerb(token, previous) || // 勉強 + する
    isCompoundNoun(token, previous) // 日本 + 語
  );
}

function isSuruVerb(token: Token, previous: Token): boolean {
  return (
    token.basic_form === SURU_VERB && previous.pos_detail_1 === TAG.suruNoun
  );
}

function isCompoundNoun(token: Token, previous: Token): boolean {
  return token.pos === TAG.noun && previous.pos === TAG.noun;
}
