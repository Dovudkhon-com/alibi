import { describe, expect, it } from "vitest";
import { realistic } from "../data/realistic";
import { silly } from "../data/silly";
import { getExcuseOfTheDay } from "../lib/daily";

describe.each(["realistic", "silly"] as const)("daily %s excuse", (mode) => {
  it("agrees across local dates within one UTC day", () => {
    const early = new Date("2026-12-14T16:00:00-08:00");
    const late = new Date("2026-12-16T08:59:59+09:00");
    expect(getExcuseOfTheDay(mode, early)).toBe(getExcuseOfTheDay(mode, late));
  });

  it("changes at UTC midnight across a sample week", () => {
    for (let day = 1; day <= 7; day++) {
      const midnight = Date.UTC(2026, 0, day);
      const previous = getExcuseOfTheDay(mode, new Date(midnight - 1));
      expect(getExcuseOfTheDay(mode, new Date(midnight))).not.toBe(previous);
    }
  });
});

it("returns content from the requested mode", () => {
  const date = new Date("2026-12-15T00:00:00Z");
  expect(Object.values(realistic).flat()).toContain(getExcuseOfTheDay("realistic", date));
  const sentence = getExcuseOfTheDay("silly", date);
  expect(silly.openings.some((opening) => sentence.startsWith(opening))).toBe(true);
  expect(silly.twists.some((twist) => sentence.endsWith(twist))).toBe(true);
});
