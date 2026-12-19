import type {PublicPath} from 'wxt/browser';
import type {JlptLevel} from '../../model/types';

/** Where `pnpm jlpt` puts the levels inside the extension. */
const JLPT_PATH = '/jlpt/jlpt.json' as PublicPath;

/** Each "word|reading" with its level. */
type JlptLevels = Readonly<Record<string, JlptLevel>>;

let levelsPromise: Promise<JlptLevels> | undefined;

/** The JLPT level of a word read a certain way, or null if it's in no list. */
export async function matchJlptLevel(
  word: string,
  reading: string,
): Promise<JlptLevel | null> {
  const levels = await loadLevels();
  return levels[`${word}|${reading}`] ?? null;
}

/** Load the levels on the first call, then reuse them. */
function loadLevels(): Promise<JlptLevels> {
  levelsPromise ??= fetchLevels();
  return levelsPromise;
}

async function fetchLevels(): Promise<JlptLevels> {
  const response = await fetch(browser.runtime.getURL(JLPT_PATH));
  if (!response.ok) throw new Error('Could not load the JLPT levels');
  return (await response.json()) as JlptLevels;
}
