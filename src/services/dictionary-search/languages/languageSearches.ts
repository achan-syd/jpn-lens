import type {LanguageID} from '@/services/languages';
import type {LanguageSearch} from '../model/types';
import {searchJapaneseTerms} from './japanese/searchJapaneseTerms';

/** The search of each language that has one. */
export const LANGUAGE_SEARCHES: Partial<Record<LanguageID, LanguageSearch>> = {
  ja: searchJapaneseTerms,
};
