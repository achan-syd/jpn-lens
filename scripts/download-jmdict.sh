#!/usr/bin/env bash
# Download the pinned English JMdict and its example sentences into public/
set -euo pipefail

# Bump all three together
version='3.6.2+20261201004531'
sha_dict='7cfd77275c340adce8bd71041a6f5d36a3f27c8b459f7a650c8f74b87ce0c5c1'
sha_examples='afe91442e5379950b49e0a72ebc2753019c6b44d85a5b23f824f96d806464128'

dict=public/jmdict/jmdict-eng.json
examples=public/jmdict/jmdict-examples-eng.json
stamp=node_modules/.cache/jmdict-version
[[ -f $dict && -f $examples && -f $stamp && $(<"$stamp") == "$version" ]] && exit 0

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
tag=${version/+/%2B}

# download <release file name> <sha256> <output path>
download() {
  curl -fL "https://github.com/scriptin/jmdict-simplified/releases/download/$tag/$1-$tag.json.tgz" -o "$tmp/$1.tgz"
  echo "$2  $tmp/$1.tgz" | shasum -a 256 -c -
  tar -xzOf "$tmp/$1.tgz" > "$tmp/$1.json"
  mkdir -p "${3%/*}"
  mv "$tmp/$1.json" "$3"
}

download jmdict-eng "$sha_dict" "$dict"
download jmdict-examples-eng "$sha_examples" "$examples"

mkdir -p "${stamp%/*}"
echo "$version" > "$stamp"
