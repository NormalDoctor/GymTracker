#!/bin/bash
# Puts the folder "out" on a branch of its own. Usage: back.sh <branch> <token>
cd out && git init -q -b "$1" . && git add -A && git -c user.name=build -c user.email=build@users.noreply.github.com commit -q -m "Result of $GITHUB_SHA" && git push -q -f "https://x-access-token:$2@github.com/$GITHUB_REPOSITORY.git" "$1"
