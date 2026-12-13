import type {LanguageID} from '@/services/languages';

export type SelectedText = {
  text: string;
  language: LanguageID | null;
};

export const EMPTY_SELECTED_TEXT: SelectedText = {
  text: '',
  language: null,
};
