import { describe, expect, it } from "vitest";
import { categories } from "../data/categories";
import { realistic } from "../data/realistic";
import { silly } from "../data/silly";
import { generateExcuse } from "../lib/generate";

describe.each(categories)("generateExcuse for $label", ({ id }) => {
  it("selects from the chosen realistic category", () => {
    expect(realistic[id]).toHaveLength(20);
    expect(generateExcuse("realistic", id, null, () => 0)).toBe(realistic[id][0]);
    expect(generateExcuse("realistic", id, null, () => 0.999)).toBe(realistic[id].at(-1));
  });

  it("uses the chosen subject and action lists in order", () => {
    const { subjects, actions } = silly.byCategory[id];
    const rolls = [0, 0.15, 0.25, 0.999];
    expect(generateExcuse("silly", id, null, () => rolls.shift()!)).toBe(
      [silly.openings[0], subjects[1], actions[2], silly.twists.at(-1)].join(" "),
    );
  });

  it.each(["realistic", "silly"] as const)("avoids repeats in %s even with identical rolls", (mode) => {
    const first = generateExcuse(mode, id, null, () => 0);
    const next = generateExcuse(mode, id, first, () => 0);
    expect(next).not.toBe(first);
    expect(next).not.toContain("undefined");
  });
});

it("returns the only realistic excuse if no alternative exists", () => {
  const original = realistic.work;
  try {
    realistic.work = ["Only option"];
    expect(generateExcuse("realistic", "work", "Only option")).toBe("Only option");
  } finally {
    realistic.work = original;
  }
});

it("has 100 unique realistic excuses and 112,500 distinct silly combinations", () => {
  expect(new Set(Object.values(realistic).flat()).size).toBe(100);
  const sentences = new Set<string>();
  for (const { subjects, actions } of Object.values(silly.byCategory)) {
    for (const subject of subjects) {
      for (const action of actions) {
        for (const opening of silly.openings) {
          for (const twist of silly.twists) {
            sentences.add([opening, subject, action, twist].join(" "));
          }
        }
      }
    }
  }
  expect(sentences.size).toBe(112_500);
});
