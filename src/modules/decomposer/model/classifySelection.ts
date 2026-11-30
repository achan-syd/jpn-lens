import type {LanguageTextRules, SelectionKind} from './types';

/** Decide how a selection should be handled, using one language's rules. */
export function classifySelection(
  selectedText: string,
  rules: LanguageTextRules,
): SelectionKind {
  const trimmedText = selectedText.trim();
  if (trimmedText === '') return 'empty';

  return rules.classify(trimmedText);
}
