import { categories } from "../data/categories";
import type { Excuse } from "../types";

export type Library = { favorites: Excuse[]; history: Excuse[] };
export const historyLimit = 20;

function isExcuse(value: unknown): value is Excuse {
  if (!value || typeof value !== "object") return false;
  const { text, mode, category, escalation } = value as Partial<Excuse>;
  return typeof text === "string" && text.trim().length > 0 &&
    (mode === "realistic" || mode === "silly") &&
    (escalation === undefined ||
      (typeof escalation?.original === "string" && [2, 3, 4].includes(escalation.level))) &&
    categories.some(({ id }) => id === category);
}

export function parseLibrary(raw: string | null): Library {
  const empty = { favorites: [], history: [] };
  if (!raw) return empty;
  try {
    const saved = JSON.parse(raw);
    return {
      favorites: Array.isArray(saved?.favorites) ? saved.favorites.filter(isExcuse) : [],
      history: Array.isArray(saved?.history) ? saved.history.filter(isExcuse).slice(0, historyLimit) : [],
    };
  } catch {
    return empty;
  }
}

export function addToHistory(library: Library, item: Excuse): Library {
  return { ...library, history: [item, ...library.history].slice(0, historyLimit) };
}

export function toggleFavorite(library: Library, item: Excuse): Library {
  const others = library.favorites.filter(({ text }) => text !== item.text);
  const saved = others.length < library.favorites.length;
  return { ...library, favorites: saved ? others : [item, ...others] };
}
