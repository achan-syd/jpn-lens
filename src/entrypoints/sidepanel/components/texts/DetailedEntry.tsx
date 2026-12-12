import type {DictionaryEntry} from '@/services/dictionary-search';

type DetailedEntryProperties = {
  entry: DictionaryEntry;
};

/** The whole entry: every sense with its parts of speech. */
export function DetailedEntry({entry}: DetailedEntryProperties) {
  return (
    <div>
      {/* TODO: the term with its reading, like CompactEntry */}
      {/* TODO: one block per sense */}
      {entry.senses.map((sense, index) => (
        <div key={index}>
          {/* TODO: parts of speech, e.g. noun, suru verb */}
          {/* TODO: numbered meanings */}
          <p>{sense.meanings.join('; ')}</p>
        </div>
      ))}
      {/* TODO: Japanese-only fields, e.g. isCommon */}
    </div>
  );
}
