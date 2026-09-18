#!/bin/bash
set -u
if ! command -v node >/dev/null 2>&1; then
  printf '%s\n' '{"continue":false}'
  printf '%s\n' 'Skill evaluation unavailable.' >&2
  exit 2
fi
exec node -e '
const fs = require("node:fs");
const path = require("node:path");
function finish(ok) {
  process.stdout.write(JSON.stringify({ continue: ok }) + "\n");
  if (!ok) process.stderr.write("Skill structure evaluation failed or input/resource unavailable.\n");
  process.exit(ok ? 0 : 2);
}
try {
  const input = JSON.parse(fs.readFileSync(0, "utf8"));
  if (!input || typeof input.prompt !== "string" || !input.prompt.trim() || !Array.isArray(input.attachments)) finish(false);
  if (!/\b(?:evaluate skills|skill eval)\b/i.test(input.prompt)) finish(true);
  const root = fs.realpathSync(process.cwd());
  for (const name of ["bug-investigator", "migration-planner", "refactor-assistant", "test-generator", "doc-generator", "code-reviewer"]) {
    const file = fs.realpathSync(path.join(root, ".cursor/skills", name, "SKILL.md"));
    const relative = path.relative(root, file);
    if (relative.startsWith(".." + path.sep) || path.isAbsolute(relative)) finish(false);
    const source = fs.readFileSync(file, "utf8");
    const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(source);
    if (!match || !new RegExp("^name: " + name + "$", "m").test(match[1]) || !/^description: \S.+$/m.test(match[1]) || !/^## Steps$/m.test(source) || !/^1\. \S/m.test(source)) finish(false);
  }
  finish(true);
} catch { finish(false); }
'
