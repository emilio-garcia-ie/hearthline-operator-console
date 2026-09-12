import { describe, expect, it } from "vitest";
import { formatCents, toCents } from "../src/lib/money";

describe("formatCents", () => {
  it("formats rent of $1,500.00 from 150000 cents", () => {
    expect(formatCents(150000)).toBe("$1,500.00");
  });

  it("formats small amounts without dropping cents", () => {
    expect(formatCents(900)).toBe("$9.00");
  });

  it("formats zero and negatives", () => {
    expect(formatCents(0)).toBe("$0.00");
    expect(formatCents(-500)).toBe("-$5.00");
  });
});

describe("toCents", () => {
  it("converts dollars to integer cents", () => {
    expect(toCents(1500)).toBe(150000);
    expect(toCents(9.99)).toBe(999);
  });
});
