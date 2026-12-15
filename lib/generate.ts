import { categories } from "../data/categories";
import { realistic } from "../data/realistic";
import { silly } from "../data/silly";
import type { CategoryId, Excuse, Mode } from "../types";
import { pick } from "./rng";

export function generateExcuse(
  mode: Mode,
  category: CategoryId,
  last: string | null = null,
  random = Math.random,
): string {
  if (mode === "realistic") {
    const choices = realistic[category];
    if (choices.length === 1) return choices[0];
    return pick(choices.filter((text) => text !== last), random);
  }

  const { subjects, actions } = silly.byCategory[category];
  const start = [
    pick(silly.openings, random),
    pick(subjects, random),
    pick(actions, random),
  ].join(" ");

  // Exclude the one ending that could repeat the previous sentence.
  const endings = silly.twists.filter((twist) => `${start} ${twist}` !== last);
  return `${start} ${pick(endings, random)}`;
}

export function surpriseMe(last: string | null, random = Math.random): Excuse {
  const mode = pick(["realistic", "silly"] as const, random);
  const category = pick(categories, random).id;
  return { mode, category, text: generateExcuse(mode, category, last, random) };
}
