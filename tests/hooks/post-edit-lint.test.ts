import { afterEach, beforeEach, describe, it, expect } from "vitest";
import { rmSync, symlinkSync } from "node:fs";
import path from "node:path";
import { check, fixture, runHook } from "./fixtures";

let f: ReturnType<typeof fixture>;
beforeEach(() => { f = fixture(); });
afterEach(() => f.remove());
const run = (input: unknown, env = {}) => runHook("post-edit-lint", f.cwd, input, env);
const payload = () => ({ file_path: path.join(f.cwd, "sample.js"), edits: [] });

describe("post-edit-lint actual ESLint observation", () => {
  it("allows a lint-clean file without changing it", () => {
    const before = f.read("sample.js");
    check(run(payload()), 0, {});
    expect(f.read("sample.js")).toBe(before);
  });
  it("returns failure for a real lint error without claiming to veto the edit", () => {
    f.write("sample.js", "const unused = 1;\n");
    check(run(payload()), 2, {});
    expect(f.read("sample.js")).toContain("unused");
  });
  it.each(["{", "", "null", "{}"])("rejects invalid input %s", (input) => {
    check(run(input), 2, {});
  });
  it("rejects paths outside the project including symlinks", () => {
    symlinkSync("/etc/hosts", path.join(f.cwd, "outside.js"));
    check(run({ file_path: path.join(f.cwd, "outside.js"), edits: [] }), 2, {});
  });
  it("reports an unavailable lint dependency", () => {
    rmSync(path.join(f.cwd, "node_modules"));
    check(run(payload()), 2, {});
  });
  it("reports unavailable Node", () => {
    check(run(payload(), { PATH: "/nonexistent" }), 2, {});
  });
});
