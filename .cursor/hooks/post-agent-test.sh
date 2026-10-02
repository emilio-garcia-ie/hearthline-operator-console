#!/bin/bash
set -u
if ! command -v node >/dev/null 2>&1; then
  printf '%s\n' '{}'
  printf '%s\n' 'Post-agent tests unavailable; completed turn is not blocked.' >&2
  exit 2
fi
exec node -e '
const fs = require("node:fs");
const { spawnSync } = require("node:child_process");
function finish(ok) {
  process.stdout.write("{}\n");
  if (!ok) process.stderr.write("Post-agent tests failed or input/dependency unavailable; completed turn is not blocked.\n");
  process.exit(ok ? 0 : 2);
}
try {
  const input = JSON.parse(fs.readFileSync(0, "utf8"));
  if (!input || !["completed", "aborted", "error"].includes(input.status) || !Number.isInteger(input.loop_count) || input.loop_count < 0) finish(false);
  if (input.status !== "completed") finish(true);
  if (!fs.existsSync("node_modules/vitest/vitest.mjs")) finish(false);
  const result = spawnSync("npm", ["test", "--", "--maxWorkers=2", "--minWorkers=1"], { stdio: "ignore", timeout: 120000 });
  finish(!result.error && result.status === 0);
} catch { finish(false); }
'
