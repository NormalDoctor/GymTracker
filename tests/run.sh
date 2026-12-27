#!/bin/bash
# Runs one of the test scripts, without the network notes that Claude's workspace adds. Usage: run.sh name.mjs [arguments]
cd "$(dirname "$0")"; node "$@" 2>&1 | grep -vE "agent-proxy|accounts.google|If a host|Allowed domains|Use the Read tool"
