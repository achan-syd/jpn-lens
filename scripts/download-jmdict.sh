#!/usr/bin/env bash
# Download the pinned English JMdict, with its example sentences, into public/
set -euo pipefail

# Bump both together
version='3.6.2+20261201004531'
sha='afe91442e5379950b49e0a72ebc2753019c6b44d85a5b23f824f96d806464128'

out=public/jmdict/jmdict-examples-eng.json
stamp=node_modules/.cache/jmdict-version
[[ -f $out && -f $stamp && $(<"$stamp") == "$version" ]] && exit 0

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
tag=${version/+/%2B}
curl -fL "https://github.com/scriptin/jmdict-simplified/releases/download/$tag/jmdict-examples-eng-$tag.json.tgz" -o "$tmp/jmdict.tgz"
echo "$sha  $tmp/jmdict.tgz" | bash "$(dirname "$0")/sha256check.sh"
tar -xzOf "$tmp/jmdict.tgz" > "$tmp/jmdict.json"

mkdir -p "${out%/*}" "${stamp%/*}"
mv "$tmp/jmdict.json" "$out"
echo "$version" > "$stamp"
