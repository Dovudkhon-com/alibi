import { expect, it } from "vitest";
import { addToHistory, parseLibrary, toggleFavorite, type Library } from "../lib/library";
import type { Excuse } from "../types";

const item: Excuse = { mode: "realistic", category: "work", text: "Train delay" };
const other: Excuse = { mode: "silly", category: "school", text: "My train fell asleep" };
const empty: Library = { favorites: [], history: [] };

it("keeps only the 20 most recent results, newest first", () => {
  const results = Array.from({ length: 24 }, (_, i) => ({ ...item, text: String(i) }));
  const library = results.reduce(addToHistory, empty);
  expect(library.history).toEqual(results.slice(-20).reverse());
});

it("counts repeated generations and only saves one favorite per text", () => {
  const library = addToHistory(addToHistory(addToHistory(empty, item), other), item);
  const saved = toggleFavorite(library, item);
  expect(saved.favorites).toEqual([item]);
  expect(toggleFavorite(saved, { ...item })).toEqual(library);
  expect(library.history).toEqual([item, other, item]);
});

it("keeps favorites after history rolls over and both lists survive reload", () => {
  let library = toggleFavorite(addToHistory(empty, item), item);
  for (let i = 0; i < 20; i++) library = addToHistory(library, other);
  expect(library.history).not.toContainEqual(item);
  expect(library.favorites).toEqual([item]);
  expect(parseLibrary(JSON.stringify(library))).toEqual(library);
});

it("ignores malformed entries without discarding valid ones", () => {
  const raw = JSON.stringify({
    favorites: [null, {}, { ...item, mode: "other" }, item],
    history: [false, { ...item, category: "other" }, { ...item, text: 123 }, other],
  });
  expect(parseLibrary(raw)).toEqual({ favorites: [item], history: [other] });
});

it.each([null, "{", "null", "[]", '{"history":"abc"}'])("handles missing or damaged storage (%s)", (raw) => {
  expect(parseLibrary(raw)).toEqual(empty);
});
