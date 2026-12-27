#!/bin/bash
# Builds the app and puts the web version into docs/, the folder that GitHub Pages serves. The Android app is made from the same files.
# Usage: tools/site.sh        builds and replaces docs/
#        tools/site.sh check  builds and only says whether docs/ is the same
set -e; cd "$(dirname "$0")/.."; node tools/build.mjs 1>&2
# Until Pages is switched over to docs/, the same files also lie in the main folder. They go away with: git rm .nojekyll $(tools/site.sh top)
TOP=$([ -f index.html ] && ls dist/app | grep -v README.md || true)
if [ "${1:-}" = top ]; then echo $TOP; exit; fi
if [ "${1:-}" = check ]; then
  diff -rq -x .nojekyll dist/app docs && echo "docs/ is what the source makes"
  for f in $TOP; do cmp "dist/app/$f" "$f"; done; [ -z "$TOP" ] || echo "and so are the $(echo $TOP | wc -w) files in the main folder"; exit
fi
rm -rf docs; cp -r dist/app docs; touch docs/.nojekyll; for f in $TOP; do cp "dist/app/$f" .; done; echo "docs/ is up to date"
