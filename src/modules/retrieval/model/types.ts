import type {SelectionKind} from '@/modules/decomposer';
import type {LanguageID} from '@/shared/languages';

/** A highlighted text, its language, and how it should be handled. */
export type SelectedText = {
  text: string;
  kind: SelectionKind;
  language: LanguageID | null;
};

export const EMPTY_SELECTED_TEXT: SelectedText = {
  text: '',
  kind: 'empty',
  language: null,
};
