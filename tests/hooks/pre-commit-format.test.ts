import { afterEach, beforeEach, describe, it, expect } from "vitest";
import { check, fixture, runHook } from "./fixtures";

let f: ReturnType<typeof fixture>;
beforeEach(() => { f = fixture(); f.git("init", "--quiet"); });
afterEach(() => f.remove());
const run = (input: unknown, env = {}) => runHook("pre-commit-format", f.cwd, input, env);
const payload = () => ({ command: "git commit -m sample", cwd: f.cwd });

describe("pre-commit-format actual staged whitespace check", () => {
  it("allows valid staged content without changing it", () => {
    f.git("add", "sample.js");
    const before = f.read("sample.js");
    check(run(payload()), 0, { permission: "allow" });
    expect(f.read("sample.js")).toBe(before);
  });
  it("blocks real staged whitespace errors without formatting", () => {
    f.write("sample.js", "const value = 1;  \n");
    f.git("add", "sample.js");
    check(run(payload()), 2, { permission: "deny" });
    expect(f.read("sample.js")).toBe("const value = 1;  \n");
  });
  it("allows unrelated commands without evaluating their text", () => {
    check(run({ command: "printf harmless", cwd: f.cwd }), 0, { permission: "allow" });
  });
  it.each(["{", "", "null", "{}"])("blocks invalid input %s", (input) => {
    check(run(input), 2, { permission: "deny" });
  });
  it("blocks an unexpected working directory", () => {
    check(run({ command: "git commit", cwd: "/" }), 2, { permission: "deny" });
  });
  it("blocks unavailable Node without leaking stdin", () => {
    const result = run(payload(), { PATH: "/nonexistent" });
    check(result, 2, { permission: "deny" });
    expect(result.stderr).not.toContain(f.cwd);
  });
});
