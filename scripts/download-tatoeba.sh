#!/usr/bin/env bash
# Download the latest Tatoeba sentences into public/, replacing any older copy
set -euo pipefail
cd "$(dirname "$0")/.."

base='https://downloads.tatoeba.org/exports'
out=public/tatoeba

for tool in curl bzcat tar node; do
    command -v "$tool" >/dev/null || { echo "$tool is required" >&2; exit 1; }
done

fetch() {
    curl --fail --location --retry 3 --proto '=https' "$1"
}

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
fetch "$base/per_language/jpn/jpn_sentences.tsv.bz2" | bzcat > "$tmp/jpn_sentences.tsv"
fetch "$base/per_language/eng/eng_sentences.tsv.bz2" | bzcat > "$tmp/eng_sentences.tsv"
fetch "$base/jpn_indices.tar.bz2" | tar -xjO jpn_indices.csv > "$tmp/jpn_indices.csv"
mkdir "$tmp/built"
node scripts/build-tatoeba.mjs "$tmp" "$tmp/built"

# Replace the old copy only after a good build
rm -rf "$out"
mkdir -p "${out%/*}"
mv "$tmp/built" "$out"
