#!/bin/bash
# Fetches the results of a commit that are there already.
SHA=$1; rm -rf /home/claude/android-out; mkdir -p /home/claude/android-out; cd /home/claude/gymtracker
for b in $(git ls-remote --heads origin 'android-out*' | awk '{print $2}' | sed 's#refs/heads/##'); do
  git fetch -q origin "$b" && [ "$(git log -1 --format=%s FETCH_HEAD)" = "Result of $SHA" ] || continue
  mkdir -p /home/claude/android-out/$b && git archive FETCH_HEAD | tar -x -C /home/claude/android-out/$b; echo "$b: $(tail -1 /home/claude/android-out/$b/test.txt 2>/dev/null)"
done
