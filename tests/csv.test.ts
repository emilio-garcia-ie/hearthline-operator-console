import { describe, expect, it } from "vitest";
import { toCSV } from "../src/lib/csv";

describe("toCSV", () => {
  it("returns an empty file (not headers) for an empty selection", () => {
    expect(toCSV([{ id: "pay-0001" }], [])).toBe("");
  });

  it("keeps the requested column order", () => {
    const out = toCSV(
      [{ id: "p1", amount_cents: 900, status: "late" }],
      ["status", "id", "amount_cents"]
    );
    expect(out).toBe("status,id,amount_cents\nlate,p1,900\n");
  });

  it("quotes values containing commas, quotes, or newlines", () => {
    const out = toCSV([{ note: 'a,"b"\nc' }], ["note"]);
    expect(out).toBe('note\n"a,""b""\nc"\n');
  });
});
