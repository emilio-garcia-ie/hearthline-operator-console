import { afterEach, beforeEach, describe, it } from "vitest";
import { rmSync } from "node:fs";
import path from "node:path";
import { check, fixture, runHook } from "./fixtures";

let f: ReturnType<typeof fixture>;
beforeEach(() => { f = fixture(); });
afterEach(() => f.remove());
const run = (input: unknown, env = {}) => runHook("skill-eval-trigger", f.cwd, input, env);
const payload = { prompt: "evaluate skills", attachments: [] };

describe("skill-eval-trigger actual skill metadata checks", () => {
  it("allows all six well-formed skills", () => {
    check(run(payload), 0, { continue: true });
  });
  it("blocks a skill with missing description", () => {
    f.write(".cursor/skills/bug-investigator/SKILL.md", "---\nname: bug-investigator\n---\n## Steps\n1. Diagnose.\n");
    check(run(payload), 2, { continue: false });
  });
  it("blocks a missing skill resource", () => {
    rmSync(path.join(f.cwd, ".cursor/skills/code-reviewer/SKILL.md"));
    check(run(payload), 2, { continue: false });
  });
  it("allows unrelated prompts without interpreting them as commands", () => {
    check(run({ prompt: "explain payments", attachments: [] }), 0, { continue: true });
  });
  it.each(["{", "", "null", "{}"])("blocks invalid input %s", (input) => {
    check(run(input), 2, { continue: false });
  });
  it("blocks unavailable Node", () => {
    check(run(payload, { PATH: "/nonexistent" }), 2, { continue: false });
  });
});
