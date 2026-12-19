// Builds sentences.json and index.json from the Tatoeba exports
import {createReadStream, writeFileSync} from 'node:fs';
import {argv, exit, stderr} from 'node:process';
import {createInterface} from 'node:readline';

const MIN_SENTENCES = 50_000;

const [, , inFolder, outFolder] = argv;
if (!inFolder || !outFolder) {
  stderr.write('usage: build-tatoeba.mjs <exports folder> <output folder>\n');
  exit(1);
}

const {sentences, index} = await buildCorpus(inFolder);
if (sentences.length < MIN_SENTENCES) {
  throw new Error(
    `Only ${sentences.length} sentences, the export looks broken`,
  );
}
writeFileSync(`${outFolder}/sentences.json`, JSON.stringify(sentences));
writeFileSync(
  `${outFolder}/index.json`,
  JSON.stringify(Object.fromEntries(index)),
);

async function buildCorpus(folder) {
  const indexRows = await readIndexRows(`${folder}/jpn_indices.csv`);
  const japanese = await readTexts(
    `${folder}/jpn_sentences.tsv`,
    new Set(indexRows.map(row => row.japaneseId)),
  );
  const english = await readTexts(
    `${folder}/eng_sentences.tsv`,
    new Set(indexRows.map(row => row.englishId)),
  );

  const sentences = [];
  const index = new Map();
  for (const {japaneseId, englishId, words} of indexRows) {
    const japaneseText = japanese.get(japaneseId);
    const englishText = english.get(englishId);
    if (!japaneseText || !englishText) continue;

    const sentenceNumber = sentences.push([japaneseText, englishText]) - 1;
    for (const key of new Set(words.split(' ').map(toKey))) {
      if (!key) continue;
      index.set(key, [...(index.get(key) ?? []), sentenceNumber]);
    }
  }
  return {sentences, index};
}

/** Each sentence's id, its English id and its words. */
async function readIndexRows(path) {
  const rows = [];
  for await (const line of readLines(path)) {
    const [japaneseId, englishId, words] = line.split('\t');
    if (japaneseId && englishId && words) {
      rows.push({japaneseId, englishId, words});
    }
  }
  return rows;
}

/** Id to text of the wanted sentences. */
async function readTexts(path, wantedIds) {
  const texts = new Map();
  for await (const line of readLines(path)) {
    const [id, , text] = line.split('\t');
    if (wantedIds.has(id)) texts.set(id, text);
  }
  return texts;
}

function readLines(path) {
  return createInterface({input: createReadStream(path, 'utf8')});
}

/** "headword(reading)[sense]{form}" to "headword|reading". */
function toKey(word) {
  const match = /^([^([{]+)(?:\(([^)]+)\))?/.exec(word);
  if (!match) return '';
  const [, headword, reading] = match;
  return reading ? `${headword}|${reading}` : headword;
}
