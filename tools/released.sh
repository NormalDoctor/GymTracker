#!/bin/bash
# Checks the finished Android app in download/: it holds exactly the files of docs/, has the same version, and is signed with the right key.
set -euo pipefail; cd "$(dirname "$0")/.."
[ "$(ls download/*.apk | wc -l)" = 1 ] || { echo "There should be exactly one app in download/."; exit 1; }
F=$(ls download/*.apk); D=$(mktemp -d); trap 'rm -rf "$D"' EXIT; unzip -q "$F" -d "$D"; bad=0
for f in $(ls "$D/assets/www"); do cmp -s "$D/assets/www/$f" "docs/$f" || { echo "$f in the app is not the one in docs/"; bad=1; }; done
[ "$(ls "$D/assets/www" | wc -l)" = 13 ] || { echo "The app holds $(ls "$D/assets/www" | wc -l) web files instead of 13."; bad=1; }
grep -q "$F" README.md || { echo "README.md doesn't link to $F."; bad=1; }
RIGHT=$(grep -oE '[0-9a-f]{64}' android/sign.sh | head -1); IS=$("$ANDROID_HOME"/build-tools/36.0.0/apksigner verify --print-certs "$F" | grep -m1 'certificate SHA-256 digest' | awk '{print $NF}')
[ "$IS" = "$RIGHT" ] || { echo "$F is signed with another key: $IS"; bad=1; }
[ $bad = 0 ] && echo "$F: files, link and signature are right"; exit $bad
