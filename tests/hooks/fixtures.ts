import { spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync, symlinkSync, rmSync, readFileSync, copyFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { expect } from "vitest";

export const root = path.resolve(__dirname, "../..");
export const skillNames = ["bug-investigator", "migration-planner", "refactor-assistant", "test-generator", "doc-generator", "code-reviewer"];

export function fixture() {
  const cwd = mkdtempSync(path.join(tmpdir(), "hearthline-hook-"));
  symlinkSync(path.join(root, "node_modules"), path.join(cwd, "node_modules"), "dir");
  writeFileSync(path.join(cwd, "package.json"), JSON.stringify({
    private: true,
    scripts: {
      lint: "eslint sample.js",
      test: "vitest run",
      build: "tsc --noEmit --skipLibCheck --target es2017 build.ts",
    },
  }));
  writeFileSync(path.join(cwd, ".eslintrc.json"), JSON.stringify({ root: true, env: { es2021: true }, rules: { "no-unused-vars": "error" } }));
  writeFileSync(path.join(cwd, "sample.js"), "const value = 1;\nvoid value;\n");
  writeFileSync(path.join(cwd, "build.ts"), "export const value: number = 1;\n");
  writeFileSync(path.join(cwd, "sample.test.ts"), 'import { expect, it } from "vitest";\nit("adds", () => expect(1 + 1).toBe(2));\n');
  for (const name of skillNames) {
    mkdirSync(path.join(cwd, ".cursor/skills", name), { recursive: true });
    copyFileSync(path.join(root, ".cursor/skills", name, "SKILL.md"), path.join(cwd, ".cursor/skills", name, "SKILL.md"));
  }
  return {
    cwd,
    write(name: string, content: string) { writeFileSync(path.join(cwd, name), content); },
    read(name: string) { return readFileSync(path.join(cwd, name), "utf8"); },
    git(...args: string[]) {
      const result = spawnSync("git", args, { cwd, encoding: "utf8" });
      expect(result.status, result.stderr).toBe(0);
    },
    remove() { rmSync(cwd, { recursive: true, force: true }); },
  };
}

export function runHook(name: string, cwd: string, input: unknown, env: Partial<NodeJS.ProcessEnv> = {}) {
  return spawnSync("/bin/bash", [path.join(root, ".cursor/hooks", `${name}.sh`)], {
    cwd,
    input: typeof input === "string" ? input : JSON.stringify(input),
    encoding: "utf8",
    env: { ...process.env, ...env },
    timeout: 60000,
  });
}

export function check(result: ReturnType<typeof runHook>, status: number, output: object) {
  expect(result.error).toBeUndefined();
  expect(result.status, result.stderr).toBe(status);
  expect(JSON.parse(result.stdout)).toEqual(output);
}
