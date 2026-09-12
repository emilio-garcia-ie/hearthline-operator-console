#!/bin/bash
# pre-push-check.sh — .cursor beforeShellExecution hook (matcher: git push).
# Runs the test suite; blocks the push (exit 2) when tests fail.
# Reads hook JSON from stdin. Non-push commands are allowed immediately.
set -u

input=$(cat)
if ! echo "$input" | grep -q "git push"; then
  echo '{"continue": true, "permission": "allow"}'
  exit 0
fi

if npm test --silent >/tmp/hearthline-prepush.log 2>&1; then
  echo '{"continue": true, "permission": "allow"}'
  exit 0
else
  echo '{"continue": true, "permission": "deny", "user_message": "Push blocked: npm test failed. See /tmp/hearthline-prepush.log", "agent_message": "The pre-push hook ran npm test and it failed. Fix the failures before pushing."}'
  exit 2
fi
