#!/bin/bash
# Waits for a run of the workflow "Android" and fetches its results into out/phones/. Usage: tools/phones-wait.sh <number of the run> [minutes]
cd "$(dirname "$0")/.."; R=repos/NormalDoctor/GymTracker/actions/runs/$1
for i in $(seq 1 $(( ${2:-60} * 4 ))); do S=$(gh api "$R" --jq '"\(.status) \(.conclusion)"' 2>/dev/null); [[ "$S" == completed* ]] && break; sleep 15; done
echo "$S"; [[ "$S" == completed* ]] || exit 1
git fetch -q origin +refs/heads/test-results:refs/remotes/origin/test-results
[[ "$(git log -1 --format=%s origin/test-results)" == *"run $1" ]] || { echo "The branch test-results is from another run: $(git log -1 --format=%s origin/test-results)"; exit 1; }
rm -rf out/phones; mkdir -p out/phones; git archive origin/test-results | tar -x -C out/phones; cat out/phones/summary.txt
