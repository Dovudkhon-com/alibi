import { categories } from "../data/categories";
import type { Excuse, Mode } from "../types";
import { generateExcuse } from "./generate";
import { pick, seededRandom } from "./rng";

export function getDailyEntry(mode: Mode, date: Date): Excuse {
  const utcDay = date.toISOString().slice(0, 10);
  const random = seededRandom(utcDay + mode);
  const category = pick(categories, random);
  return { mode, category: category.id, text: generateExcuse(mode, category.id, null, random) };
}

export function getExcuseOfTheDay(mode: Mode, date = new Date()): string {
  return getDailyEntry(mode, date).text;
}
