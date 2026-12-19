// Builds a "word|reading" to level lookup from the JLPT csv files
import {readFileSync} from 'node:fs';
import {parse} from 'csv-parse/sync';
import {argv, exit, stderr, stdout} from 'node:process';

// Easiest first
const LEVELS = [5, 4, 3, 2, 1];

const MIN_WORDS = 5000;

const [, , folder] = argv;
if (!folder) {
  stderr.write('usage: build-jlpt.mjs <csv folder>\n');
  exit(1);
}

const lookup = buildLookup(folder);
if (lookup.size < MIN_WORDS) {
  throw new Error(`Only ${lookup.size} words, the lists look broken`);
}
stdout.write(JSON.stringify(Object.fromEntries(lookup)));

/** Each "word|reading" with its easiest level. */
function buildLookup(folder) {
  const lookup = new Map();
  for (const level of LEVELS) {
    for (const {expression, reading} of readRows(`${folder}/n${level}.csv`)) {
      for (const key of toKeys(expression, reading)) {
        if (!lookup.has(key)) lookup.set(key, level);
      }
    }
  }
  return lookup;
}

function readRows(path) {
  return parse(readFileSync(path, 'utf8'), {columns: true, bom: true});
}

/** Every "word|reading" a row stands for. */
function toKeys(expression, reading) {
  const isAffix = /[～〜]/.test(expression);
  if (isAffix) return [];

  const words = splitVariants(expression);
  const readings = splitVariants(removeNote(reading));
  return words.flatMap(word => readings.map(kana => `${word}|${kana}`));
}

/** Drops a note like (する) after the reading. */
function removeNote(reading) {
  return reading.replace(/\s*[(（].*[)）]$/, '');
}

function splitVariants(text) {
  return text
    .split(/[;；]/)
    .map(variant => variant.trim())
    .filter(Boolean);
}
