import { categories } from "../data/categories";
import type { Mode } from "../types";
import { generateExcuse } from "./generate";
import { pick, seededRandom } from "./rng";

export function getExcuseOfTheDay(mode: Mode, date = new Date()): string {
  const utcDay = date.toISOString().slice(0, 10);
  const random = seededRandom(utcDay + mode);
  const category = pick(categories, random);
  return generateExcuse(mode, category.id, null, random);
}
