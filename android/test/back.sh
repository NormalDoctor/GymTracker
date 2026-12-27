#!/bin/bash
# Sums up the folder "out", which has one folder for each test, and puts it on a branch of its own. Usage: back.sh <branch> <token>
cd out || exit 1
{ cat apk/signed.txt apk/build.txt 2>/dev/null | grep -E '^(signed|not signed|GymTracker|before)'
  for d in */; do d=${d%/}; [ "$d" = apk ] && continue
    last=$(grep -E '^[0-9]+ fine, [0-9]+ failed' "$d/test.txt" 2>/dev/null | tail -1)
    if [[ "$last" == *" 0 failed" ]]; then echo "ok   $d: $last"; else echo "FAIL $d: ${last:-stopped before the end}"; grep '^FAIL' "$d/test.txt" 2>/dev/null | cut -c1-300 | sed 's/^/       /'; fi
  done; } > summary.txt
git init -q -b "$1" . && git add -A && git -c user.name=build -c user.email=build@users.noreply.github.com commit -q -m "Result of $GITHUB_SHA, run $GITHUB_RUN_ID" && git push -q -f "https://x-access-token:$2@github.com/$GITHUB_REPOSITORY.git" "$1"
