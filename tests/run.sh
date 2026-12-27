#!/bin/bash
# Runs one of the test scripts without the network notes this workspace adds.
node "$@" 2>&1 | grep -vE "agent-proxy|accounts.google|If a host|Allowed domains|Use the Read tool"
