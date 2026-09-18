import { afterEach, beforeEach, describe, it, expect } from "vitest";
import { spawnSync } from "node:child_process";
import { rmSync } from "node:fs";
import path from "node:path";
import { check, fixture, runHook } from "./fixtures";

let f: ReturnType<typeof fixture>;
beforeEach(() => { f = fixture(); });
afterEach(() => f.remove());
const run = (input: unknown, env = {}) => runHook("ci-gate", f.cwd, input, env);
const payload = () => ({ command: "git push", cwd: f.cwd });

describe("ci-gate actual lint, test, and type-build checks", () => {
  it("allows when every real check passes, without pushing", () => {
    for (const args of [["run", "lint", "--", "--no-cache"], ["test", "--", "--maxWorkers=2", "--minWorkers=1"], ["run", "build"]]) {
      const result = spawnSync("npm", args, { cwd: f.cwd, encoding: "utf8" });
      expect(result.status, result.stdout + result.stderr).toBe(0);
    }
    check(run(payload()), 0, { permission: "allow" });
  }, 60000);
  it.each([
    ["sample.js", "const unused = 1;\n"],
    ["sample.test.ts", 'import { expect, it } from "vitest";\nit("adds", () => expect(1 + 1).toBe(3));\n'],
    ["build.ts", 'export const value: number = "wrong";\n'],
  ])("blocks genuine CI failure in %s", (name, source) => {
    f.write(name, source);
    check(run(payload()), 2, { permission: "deny" });
  }, 60000);
  it("allows non-push commands without running checks", () => {
    rmSync(path.join(f.cwd, "node_modules"));
    check(run({ command: "git status", cwd: f.cwd }), 0, { permission: "allow" });
  });
  it.each(["{", "", "null", "{}"])("blocks invalid input %s", (input) => {
    check(run(input), 2, { permission: "deny" });
  });
  it("blocks missing build/test dependencies", () => {
    rmSync(path.join(f.cwd, "node_modules"));
    check(run(payload()), 2, { permission: "deny" });
  });
  it("blocks unavailable Node", () => {
    check(run(payload(), { PATH: "/nonexistent" }), 2, { permission: "deny" });
  });
});
