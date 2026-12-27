#!/bin/bash
# Runs every test and prints one line for each. Usage: all.sh [names]
cd /home/claude/tools; export NOW=${NOW-2026-12-25T18:00:00}; node build.mjs > /tmp/build.log 2>&1 || { cat /tmp/build.log; exit 1; }
for t in ${@:-flows t8 t9 food food2 codes meals plan shop stats weight suggest week setup plates active gyms prices supps recap chat guide data xchg upgrade idle offline update swidths fwidths}; do s=$(date +%s); timeout 290 ./run.sh $t.mjs > /tmp/t-$t.log 2>/dev/null; echo "$t $(( $(date +%s) - s )) s: $(grep -v 'agent-proxy\|accounts.google\|^- \|If a host\|Allowed domains\|Use the Read\|gvt1' /tmp/t-$t.log | grep 'FAIL\|passed\|STOP\|rests\|busy\|good\|failed\|cut off\|look at\|still a ready\|rror' | tr '\n' ' ' | cut -c1-420)"; done
