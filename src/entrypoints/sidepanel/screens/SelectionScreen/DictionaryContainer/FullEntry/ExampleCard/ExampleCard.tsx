import {useState} from 'react';
import type {DictionaryEntry} from '@/services/dictionary-search';
import type {LanguageID} from '@/services/languages';
import {useExamples} from '@/entrypoints/sidepanel/hooks/useExamples';
import {Pager} from '@/entrypoints/sidepanel/ui/Pager/Pager';
import {ExampleSentence} from '../../ExampleSentence/ExampleSentence';

type ExampleCardProperties = {
  entry: DictionaryEntry;
  language: LanguageID | null;
};

export function ExampleCard({entry, language}: ExampleCardProperties) {
  const [page, setPage] = useState(1);
  const {examples, pageCount, isLoading} = useExamples(entry, language, page);
  if (pageCount === 0) return null;

  return (
    <section className="term-examples">
      <h3 className="term-examples-title">Example sentences</h3>
      {isLoading ? (
        <p className="term-examples-status">Loading…</p>
      ) : (
        <ul className="term-examples-list">
          {examples.map(example => (
            <li key={example.text} className="term-example-box">
              <ExampleSentence example={example} />
            </li>
          ))}
        </ul>
      )}
      {pageCount > 1 && (
        <Pager page={page} pageCount={pageCount} onPageChange={setPage} />
      )}
    </section>
  );
}
