import { afterEach, beforeEach, describe, it } from "vitest";
import { rmSync } from "node:fs";
import path from "node:path";
import { check, fixture, runHook } from "./fixtures";

let f: ReturnType<typeof fixture>;
beforeEach(() => { f = fixture(); });
afterEach(() => f.remove());
const run = (input: unknown, env = {}) => runHook("post-agent-test", f.cwd, input, env);
const payload = { status: "completed", loop_count: 0 };

describe("post-agent-test actual Vitest observation", () => {
  it("allows a genuinely passing suite", () => {
    check(run(payload), 0, {});
  }, 60000);
  it("returns failure for a failing assertion, without a follow-up loop", () => {
    f.write("sample.test.ts", 'import { expect, it } from "vitest";\nit("adds", () => expect(1 + 1).toBe(3));\n');
    check(run(payload), 2, {});
  }, 60000);
  it("does not run the suite for an aborted turn", () => {
    rmSync(path.join(f.cwd, "node_modules"));
    check(run({ status: "aborted", loop_count: 0 }), 0, {});
  });
  it.each(["{", "", "null", "{}"])("rejects invalid input %s", (input) => {
    check(run(input), 2, {});
  });
  it("reports unavailable test dependencies", () => {
    rmSync(path.join(f.cwd, "node_modules"));
    check(run(payload), 2, {});
  });
  it("reports unavailable Node", () => {
    check(run(payload, { PATH: "/nonexistent" }), 2, {});
  });
});
