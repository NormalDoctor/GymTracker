#!/bin/bash
# Runs a test in the background on a copy of the app, so that work on the app can go on. Usage: snap.sh log-name script.mjs [arguments]. Result in /tmp/log-name.log
n=$1; shift; d=/tmp/snap/$n; rm -rf $d; mkdir -p $d; cp -r /home/claude/gryf/. $d/; cd /home/claude/tools
(SRC=$d timeout 900 node "$@" 2>&1 | grep --line-buffered -vE "agent-proxy|accounts.google|If a host|Allowed domains|Use the Read tool" > /tmp/$n.log; echo "finished $(date +%H:%M:%S)" >> /tmp/$n.log) > /dev/null 2>&1 &
