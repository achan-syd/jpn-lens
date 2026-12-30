#!/usr/bin/env bash
# Download the pinned JLPT vocabulary lists into public/
set -euo pipefail
cd "$(dirname "$0")/.."
root=$PWD

# Bump both together
commit='1ad66734417aca9dbcca6b2d5ee440cb13ab3ba0'
checksums=(
    '120911636c019899552aa6d7bd64b036ecef4bedfe272a744f75735c46aae5cd  n1.csv'
    '2d0f1ddd6222881cd9fc2ca701db74300af99b3f1f84d5ac3c18411c20f0c055  n2.csv'
    'ba071571d344e60b0e1fd11cd2e98a6aaa04515361653ca45147129460531297  n3.csv'
    '0e835f40a8d2a1f191d7aa499076002756fa099b95634758376f43c73793e9f6  n4.csv'
    'f89abc86b391c4f2b551bbf8910b0de6cd600973b3a9f8d98347513921929ebe  n5.csv'
)

out=public/jlpt/jlpt.json
stamp=node_modules/.cache/jlpt-version
[[ -f $out && -f $stamp && $(<"$stamp") == "$commit" ]] && exit 0

for tool in curl node; do
    command -v "$tool" >/dev/null || { echo "$tool is required" >&2; exit 1; }
done

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
for level in n1 n2 n3 n4 n5; do
    curl --fail --location --retry 3 --proto '=https' \
        "https://raw.githubusercontent.com/jamsinclair/open-anki-jlpt-decks/$commit/src/$level.csv" \
        -o "$tmp/$level.csv"
done
(cd "$tmp" && printf '%s\n' "${checksums[@]}" | bash "$root/scripts/sha256check.sh")
node scripts/build-jlpt.mjs "$tmp" > "$tmp/jlpt.json"

mkdir -p "${out%/*}" "${stamp%/*}"
mv "$tmp/jlpt.json" "$out"
echo "$commit" > "$stamp"
