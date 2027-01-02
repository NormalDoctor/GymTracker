#!/bin/bash
# Builds the app, runs the tests and prints one line for each set: ok, or BAD with what was found. Ends with an error if anything is bad.
# Usage: tests/all.sh          the usual sets, about 21 minutes
#        tests/all.sh release  all sets that have to pass before a release, about 29 minutes. Safari's engine comes on top, see safari.mjs
#        tests/all.sh NAMES    only these, such as: tests/all.sh food food2
# The whole output of a set is in /tmp/t-NAME.log. Some sets expect a certain day, so all of them run on 25 December 2026.
cd "$(dirname "$0")"; export NOW=${NOW-2026-12-25T18:00:00}
USUAL="flows t8 t9 food food2 brand batch codes label table meals plan shop stats weight suggest week setup plates active gyms groups machine sets reach prices supps recap qr shops protein targets search stretch chat guide data xchg upgrade idle offline update swidths fwidths"
SETS=${*:-$USUAL}; [ "$SETS" = release ] && SETS="$USUAL share edit android awidths nwidths setupwidths"
node ../tools/build.mjs > /tmp/build.log 2>&1 || { cat /tmp/build.log; exit 1; }
all=0
for t in $SETS; do
  s=$(date +%s); log=/tmp/t-$t.log; timeout 600 node $t.mjs > $log 2>&1; code=$?
  bad=$(grep -E '^FAIL|^STOP|STOPPED|(^| )[1-9][0-9]* failed|PAGEERROR|: false|to look at$|screens are busy|^   (small|clip|page|overlap|wraps|text wider|[A-Z]+\.)' $log)
  end=$(grep -E '[0-9]+ passed|all good|no errors|every screen rests|nothing cut off' $log | tail -1)
  [ $code = 124 ] && bad="stopped after 10 minutes. $bad"; [ -n "$end" ] || bad="didn't come to its end: $(tail -3 $log | cut -c1-300) $bad"
  if [ -n "$bad" ]; then all=1; echo "BAD  $t $(( $(date +%s) - s )) s: $(echo "$bad" | head -12 | cut -c1-300)"; else echo "ok   $t $(( $(date +%s) - s )) s: $end"; fi
done
exit $all
