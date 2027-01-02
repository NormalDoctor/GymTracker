#!/bin/bash
# Reads every script of the app as a module and names the ones with mistakes. ("node --check" alone overlooks some of them.)
cd "$(dirname "$0")/../app"; bad=0
for f in js/*.js js/reader/*.js js/lib/*.js js/screens/*.js js/data/*.js; do m=$(node --input-type=module --check < "$f" 2>&1 | grep -m1 -E "Error") && { echo "$f: $m"; bad=1; }; done
[ $bad = 0 ] && echo "all scripts are fine"; exit $bad
