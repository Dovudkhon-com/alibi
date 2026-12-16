import { describe, expect, it } from "vitest";
import { categories } from "../data/categories";
import { realistic } from "../data/realistic";
import { silly } from "../data/silly";
import { addToHistory, parseLibrary, toggleFavorite } from "../lib/library";
import { believability, escalate, verdict } from "../lib/personality";
import { readShareHash, shareHash } from "../lib/share";
import type { Excuse } from "../types";

it.each([
  [0, "Start packing your desk"], [29, "Start packing your desk"],
  [30, "Prepare for questions"], [49, "Prepare for questions"],
  [50, "Might work"], [69, "Might work"],
  [70, "Pretty convincing"], [89, "Pretty convincing"],
  [90, "Almost bulletproof"], [100, "Almost bulletproof"],
] as const)("gives %i the verdict %s", (score, label) => {
  expect(verdict(score)).toBe(label);
});

function checkStory(original: Excuse) {
  let item = original;
  const seen = new Set([original.text]);
  let score = believability(item).score;
  expect(score).toBeLessThanOrEqual(100);
  for (const level of [2, 3, 4]) {
    const next = escalate(item);
    expect(next?.escalation).toEqual({ original: original.text, level });
    if (!next) throw new Error("Missing escalation");
    expect(next.text).not.toContain("undefined");
    expect(seen.has(next.text)).toBe(false);
    seen.add(next.text);
    const rating = believability(next);
    expect(rating.score).toBeLessThan(score);
    expect(rating.score).toBeGreaterThanOrEqual(0);
    const restored = readShareHash(shareHash(next)!);
    expect(restored).toEqual(next);
    expect(believability(restored!)).toEqual(rating);
    item = next;
    score = rating.score;
  }
  expect(escalate(item)).toBeNull();
}

describe.each(categories)("$label stories", ({ id: category }) => {
  it("continues each realistic excuse through level four", () => {
    for (const text of realistic[category]) checkStory({ mode: "realistic", category, text });
  });

  it("continues each silly twist through level four", () => {
    const { subjects, actions } = silly.byCategory[category];
    for (const twist of silly.twists) {
      const text = [silly.openings[0], subjects[0], actions[0], twist].join(" ");
      checkStory({ text, category, mode: "silly" });
    }
  });
});

it("keeps existing links and restores escalations across saves", () => {
  const hash = "#v1/realistic/work/0";
  const original = readShareHash(hash)!;
  expect(shareHash(original)).toBe(hash);
  expect(original.text).toBe(realistic.work[0]);
  const next = escalate(original)!;
  expect(shareHash(next)).toBe(hash + "/2");
  const saved = toggleFavorite(addToHistory(parseLibrary(null), next), next);
  const restored = parseLibrary(JSON.stringify(saved));
  expect(restored.history[0]).toEqual(next);
  expect(escalate(restored.favorites[0])).toEqual(escalate(next));
  expect(readShareHash(hash + "/5")).toBeNull();
  expect(readShareHash(hash + "/0")).toBeNull();
});
