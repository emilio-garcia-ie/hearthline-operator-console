#!/bin/bash
set -u
if ! command -v node >/dev/null 2>&1; then
  printf '%s\n' '{"permission":"deny"}'
  printf '%s\n' 'CI checks unavailable.' >&2
  exit 2
fi
exec node -e '
const fs = require("node:fs");
const { spawnSync } = require("node:child_process");
function finish(ok) {
  process.stdout.write(JSON.stringify({ permission: ok ? "allow" : "deny" }) + "\n");
  if (!ok) process.stderr.write("CI checks failed or input/dependency unavailable. No push was executed by this hook.\n");
  process.exit(ok ? 0 : 2);
}
try {
  const input = JSON.parse(fs.readFileSync(0, "utf8"));
  if (!input || typeof input.command !== "string" || !input.command.trim() || typeof input.cwd !== "string" || fs.realpathSync(input.cwd) !== fs.realpathSync(process.cwd())) finish(false);
  if (!/\bgit\s+push\b/.test(input.command)) finish(true);
  for (const dependency of ["eslint/bin/eslint.js", "vitest/vitest.mjs", "typescript/bin/tsc"]) {
    if (!fs.existsSync("node_modules/" + dependency)) finish(false);
  }
  for (const args of [["run", "lint", "--", "--no-cache"], ["test", "--", "--maxWorkers=2", "--minWorkers=1"], ["run", "build"]]) {
    const result = spawnSync("npm", args, { stdio: "ignore", timeout: 180000 });
    if (result.error || result.status !== 0) finish(false);
  }
  finish(true);
} catch { finish(false); }
'
