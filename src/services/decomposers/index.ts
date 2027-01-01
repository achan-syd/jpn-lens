export {decompose} from './decompose';
export {detectLanguage} from './languages/detectLanguage';
export {isCompound} from './isCompound';
export {isKindOf, toParent} from './model/partOfSpeech';
export {SURU_VERB} from './languages/japanese/kuromojiRules';
export {ONLY_HIRAGANA} from './languages/japanese/characters';
export {recompose} from './recompose';
export {toReadingPairs} from './toReadingPairs';
export type {
  CompoundSegment,
  LanguageTextRules,
  TextSegment,
  ReadingPair,
} from './model/types';
export type {PartOfSpeech} from './model/partOfSpeech';
