#!/usr/bin/env bash
# Download the pinned English JMdict into public/
set -euo pipefail

# Bump both together
version='3.6.2+20261201004531'
sha='7cfd77275c340adce8bd71041a6f5d36a3f27c8b459f7a650c8f74b87ce0c5c1'

out=public/jmdict/jmdict-eng.json
stamp=node_modules/.cache/jmdict-version
[[ -f $out && -f $stamp && $(<"$stamp") == "$version" ]] && exit 0

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
tag=${version/+/%2B}
curl -fL "https://github.com/scriptin/jmdict-simplified/releases/download/$tag/jmdict-eng-$tag.json.tgz" -o "$tmp/jmdict.tgz"
echo "$sha  $tmp/jmdict.tgz" | shasum -a 256 -c -
tar -xzOf "$tmp/jmdict.tgz" > "$tmp/jmdict.json"

mkdir -p "${out%/*}" "${stamp%/*}"
mv "$tmp/jmdict.json" "$out"
echo "$version" > "$stamp"
