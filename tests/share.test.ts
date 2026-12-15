import { expect, it } from "vitest";
import { categories } from "../data/categories";
import { realistic } from "../data/realistic";
import { silly } from "../data/silly";
import { surpriseMe } from "../lib/generate";
import { readShareHash, shareHash } from "../lib/share";
import type { Excuse } from "../types";

it("round-trips every realistic excuse and silly combination", () => {
  function check(item: Excuse) {
    const hash = shareHash(item);
    const restored = hash && readShareHash(hash);
    if (!restored || restored.text !== item.text ||
        restored.category !== item.category || restored.mode !== item.mode) {
      throw new Error(`Failed to restore ${hash}: ${item.text}`);
    }
  }

  for (const { id: category } of categories) {
    for (const text of realistic[category]) {
      check({ mode: "realistic", category, text });
    }
    const { subjects, actions } = silly.byCategory[category];
    for (const opening of silly.openings) {
      for (const subject of subjects) {
        for (const action of actions) {
          for (const twist of silly.twists) {
            check({ mode: "silly", category, text: [opening, subject, action, twist].join(" ") });
          }
        }
      }
    }
  }
});

it.each([
  "", "#v2/realistic/work/1", "#v1/realistic/unknown/0", "#v1/silly/family/0.0.0",
  "#v1/silly/family/0.0.0.99", "#v1/realistic/work/0.0", "#v1/realistic/work/-1",
  "#v1/realistic/work/20", "#v1/realistic/work/arbitrary-text",
])("ignores invalid links (%s)", (hash) => {
  expect(readShareHash(hash)).toBeNull();
});

it("does not create a link to a different excuse for old saved text", () => {
  expect(shareHash({ mode: "realistic", category: "work", text: "Retired" })).toBeNull();
});

it("picks the mode and category and avoids repeating the previous result", () => {
  const first = surpriseMe(null, () => 0);
  expect(first).toEqual({ mode: "realistic", category: "work", text: realistic.work[0] });
  expect(surpriseMe(first.text, () => 0).text).not.toBe(first.text);
  const last = surpriseMe(null, () => 0.999);
  expect(last).toMatchObject({ mode: "silly", category: "family" });
  expect(last.text).toContain(silly.byCategory.family.subjects.at(-1));
  expect(surpriseMe(last.text, () => 0.999).text).not.toBe(last.text);
});
