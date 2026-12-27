#!/bin/bash
# Fetches the inputs that are too big for this repository, or not ours to publish, each at the version that was used for 1.0.
# They go to data/fetched/, which Git leaves alone. Usage: fetch.sh [usda] [tryvit] [everkinetic], or nothing for all three.
set -e; cd "$(dirname "$0")"; mkdir -p fetched
get() { # folder, repository, commit, paths
  local to=fetched/$1 from=$2 at=$3; shift 3
  [ -d "$to/.git" ] || { git init -q "$to"; git -C "$to" remote add origin "https://github.com/$from"; git -C "$to" config gc.auto 0; }
  git -C "$to" fetch -q --depth 1 --filter=blob:none origin "$at"; git -C "$to" checkout -q FETCH_HEAD -- "$@"; echo "$from: $(du -sh --exclude=.git "$to" | cut -f1)"
}
for what in ${*:-usda tryvit everkinetic}; do case $what in
  usda) get usda syntagmatic/usda-sqlite 50f78af3d455901f8d4ab33f003cf6f515996968 data/NUT_DATA.txt ;;                                  # public domain
  tryvit) get tryvit ericsocrat/tryvit 94d4457fe97170e2d417fb9193dcc93e4e895a14 db/pipelines DATA_LICENSE.md ;;                        # CC BY-NC-SA 4.0: use it to look things up, don't publish it
  everkinetic) get everkinetic everkinetic/data 446bb9a3d0c3beb6b84f7c9d77dfc8af707a2ab6 src/images-web $(grep -oE 'svg:[0-9]+' drawings.py | sort -u | sed 's#svg:#src/exercises/#') ;;   # CC BY-SA 4.0
  *) echo "unknown: $what"; exit 1 ;; esac; done
