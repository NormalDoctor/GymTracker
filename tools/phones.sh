#!/bin/bash
# Lets GitHub build and sign the Android app of the current branch and try it on simulated phones. Waits for it, and fetches everything that
# comes out into out/phones/: summary.txt, the APKs, and a folder with pictures and logs for each test.
# Usage: tools/phones.sh        builds and signs, about 3 minutes
#        tools/phones.sh all    also runs all tests in android/test/all.txt, about 25 minutes
#        tools/phones.sh "rest 36 default, update 34 default"
set -e; cd "$(dirname "$0")/.."; R=repos/NormalDoctor/GymTracker/actions; B=$(git branch --show-current)
[ -z "$(git status --porcelain)" ] || { echo "Commit your changes first, only what is committed is tried."; exit 1; }
git push -q -u origin "$B"; SHA=$(git rev-parse HEAD); was=$(gh api "$R/workflows/android.yml/runs?per_page=1" --jq '.workflow_runs[0].id // 0')
gh api -X POST "$R/workflows/android.yml/dispatches" -f ref="$B" -f "inputs[tests]=${1:-none}"; echo "started for ${SHA:0:7}"
for i in $(seq 1 30); do sleep 4; ID=$(gh api "$R/workflows/android.yml/runs?per_page=5&event=workflow_dispatch" --jq "[.workflow_runs[] | select(.id > $was and .head_sha == \"$SHA\")][0].id // empty"); [ -n "$ID" ] && break; done
[ -n "$ID" ] || { echo "GitHub didn't start it"; exit 1; }; echo "https://github.com/NormalDoctor/GymTracker/actions/runs/$ID"
tools/phones-wait.sh "$ID"
