// Turns the JLPT csv files in a folder into one JSON lookup of "word|reading" to level
import {readFileSync} from 'node:fs';
import {parse} from 'csv-parse/sync';
import {argv, stdout} from 'node:process';

// Easiest first, so a word in several levels keeps the easiest
const LEVELS = [5, 4, 3, 2, 1];

const [, , folder] = argv;
stdout.write(JSON.stringify(buildLookup(folder)));

function buildLookup(folder) {
  const lookup = {};
  for (const level of LEVELS) {
    for (const {expression, reading} of readRows(`${folder}/n${level}.csv`)) {
      for (const key of toKeys(expression, reading)) lookup[key] ??= level;
    }
  }
  return lookup;
}

function readRows(path) {
  return parse(readFileSync(path, 'utf8'), {columns: true, bom: true});
}

/** Every "word|reading" a row stands for. */
function toKeys(expression, reading) {
  const isAffix = /[～〜]/.test(expression); // not a word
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
