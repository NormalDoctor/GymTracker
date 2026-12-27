#!/bin/bash
# Reads every script of the app as a module and names the ones with mistakes.
cd /home/claude/gryf; for f in js/*.js js/lib/*.js js/screens/*.js js/data/*.js; do node --input-type=module --check < $f 2>&1 | grep -m1 -E "Error" | sed "s#^#$f: #"; done; echo checked
