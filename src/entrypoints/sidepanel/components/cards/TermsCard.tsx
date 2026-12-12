import type {ReadingPair} from '@/services/decomposers';
import {ReadingText} from '../texts/ReadingText';

export type TermEntry = {
  readonly parts: readonly ReadingPair[];
  readonly meaning: string;
};

type TermsCardProperties = {
  entries: readonly TermEntry[];
};

/** A card listing dictionary terms. */
export function TermsCard({entries}: TermsCardProperties) {
  return (
    <div className="terms-card">
      <h2 className="terms-title">Terms</h2>
      <ul>
        {entries.map((entry, index) => (
          <li key={index} className="term-row">
            <div className="term-word">
              <ReadingText parts={entry.parts} />
            </div>
            <p className="term-meaning">{entry.meaning}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
