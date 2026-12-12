import type {ReactNode} from 'react';

type TranslationCardProperties = {
  selectedText: ReactNode;
  translatedText: ReactNode;
};

/** One card: the selection, with its translation below. */
export function TranslationCard({
  selectedText,
  translatedText,
}: TranslationCardProperties) {
  return (
    <div className="selection-card">
      {selectedText}
      {translatedText}
    </div>
  );
}
