#!/bin/bash
set -u
if ! command -v node >/dev/null 2>&1; then
  printf '%s\n' '{}'
  printf '%s\n' 'Post-edit lint unavailable; completed edit is not blocked.' >&2
  exit 2
fi
exec node -e '
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
function finish(ok) {
  process.stdout.write("{}\n");
  if (!ok) process.stderr.write("Post-edit lint failed or input/dependency unavailable; completed edit is not blocked.\n");
  process.exit(ok ? 0 : 2);
}
try {
  const input = JSON.parse(fs.readFileSync(0, "utf8"));
  if (!input || typeof input.file_path !== "string" || !path.isAbsolute(input.file_path) || !Array.isArray(input.edits)) finish(false);
  const root = fs.realpathSync(process.cwd());
  const file = fs.realpathSync(input.file_path);
  const relative = path.relative(root, file);
  if (!relative || relative.startsWith(".." + path.sep) || path.isAbsolute(relative) || !fs.statSync(file).isFile()) finish(false);
  if (!/\.(?:[cm]?js|jsx|ts|tsx)$/.test(file)) finish(true);
  const eslint = path.join(root, "node_modules/eslint/bin/eslint.js");
  if (!fs.existsSync(eslint)) finish(false);
  const result = spawnSync(process.execPath, [eslint, "--no-cache", "--max-warnings", "0", "--", file], { stdio: "ignore", timeout: 45000 });
  finish(!result.error && result.status === 0);
} catch { finish(false); }
'
