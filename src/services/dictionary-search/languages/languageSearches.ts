import type {LanguageID} from '@/services/languages';
import type {LanguageSearch} from '../model/types';
import {searchJapaneseTerms} from './japanese/searchJapaneseTerms';

export const LANGUAGE_SEARCHES: Partial<Record<LanguageID, LanguageSearch>> = {
  ja: searchJapaneseTerms,
};
