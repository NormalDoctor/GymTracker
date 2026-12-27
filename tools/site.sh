#!/bin/bash
# Builds the app and puts the web version into docs/, the folder that GitHub Pages serves. The Android app is made from the same files.
# Usage: tools/site.sh        builds and replaces docs/
#        tools/site.sh check  builds and only says whether docs/ is the same
set -e; cd "$(dirname "$0")/.."; node tools/build.mjs
if [ "${1:-}" = check ]; then diff -rq -x .nojekyll dist/app docs && echo "docs/ is what the source makes"; exit; fi
rm -rf docs; cp -r dist/app docs; touch docs/.nojekyll; echo "docs/ is up to date"
