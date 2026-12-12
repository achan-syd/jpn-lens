import type {LanguageID} from '@/services/languages';

/** A highlighted text and its language. */
export type SelectedText = {
  text: string;
  language: LanguageID | null;
};

export const EMPTY_SELECTED_TEXT: SelectedText = {
  text: '',
  language: null,
};
