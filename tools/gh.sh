#!/bin/bash
# Pushes the Android branch, waits for GitHub and fetches what came out into /home/claude/android-out/<branch>. Usage: gh.sh "message"
cd /home/claude/gymtracker && git add -A && git commit -q -m "${1:-Update the Android app}" ; git push -q origin android 2>&1 | grep -v '^remote' ; SHA=$(git rev-parse HEAD); echo "pushed ${SHA:0:7}"
for i in $(seq 1 ${WAIT:-90}); do
  sleep 10; R=$(gh api "repos/NormalDoctor/gymtracker/actions/runs?head_sha=$SHA&per_page=1" --jq '.workflow_runs[0] | "\(.status) \(.conclusion) \(.id)"' 2>/dev/null)
  case "$R" in completed*) echo "$R"; break;; esac
done
[[ "$R" == completed* ]] || echo "still running: $R"
/home/claude/tools/ghout.sh $SHA
