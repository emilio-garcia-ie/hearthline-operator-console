#!/bin/bash
set -u
if ! command -v node >/dev/null 2>&1; then
  printf '%s\n' '{"permission":"deny"}'
  printf '%s\n' 'Staged whitespace check unavailable.' >&2
  exit 2
fi
exec node -e '
const fs = require("node:fs");
const { spawnSync } = require("node:child_process");
function finish(ok) {
  process.stdout.write(JSON.stringify({ permission: ok ? "allow" : "deny" }) + "\n");
  if (!ok) process.stderr.write("Staged whitespace check failed or input/dependency unavailable.\n");
  process.exit(ok ? 0 : 2);
}
try {
  const input = JSON.parse(fs.readFileSync(0, "utf8"));
  if (!input || typeof input.command !== "string" || !input.command.trim() || typeof input.cwd !== "string" || fs.realpathSync(input.cwd) !== fs.realpathSync(process.cwd())) finish(false);
  if (!/\bgit\s+commit\b/.test(input.command)) finish(true);
  const result = spawnSync("git", ["-c", "core.whitespace=blank-at-eol,blank-at-eof,space-before-tab", "diff", "--cached", "--check"], { stdio: "ignore", timeout: 30000 });
  finish(!result.error && result.status === 0);
} catch { finish(false); }
'
