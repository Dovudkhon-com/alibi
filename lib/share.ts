import { categories } from "../data/categories";
import { realistic } from "../data/realistic";
import { silly } from "../data/silly";
import type { CategoryId, Excuse, Mode } from "../types";

// Links reference positions in the v1 lists. Append new content to preserve old links.
function parts(mode: Mode, category: CategoryId) {
  if (mode === "realistic") return [realistic[category]];
  const { subjects, actions } = silly.byCategory[category];
  return [silly.openings, subjects, actions, silly.twists];
}

export function shareHash({ mode, category, text }: Excuse): string | null {
  const indices = [];
  let remaining = text;
  for (const list of parts(mode, category)) {
    const index = list.findIndex((part) => remaining === part || remaining.startsWith(part + " "));
    if (index < 0) return null;
    indices.push(index);
    remaining = remaining.slice(list[index].length + 1);
  }
  if (remaining) return null;
  return `#v1/${mode}/${category}/${indices.join(".")}`;
}

export function readShareHash(hash: string): Excuse | null {
  const match = /^#v1\/(realistic|silly)\/([a-z]+)\/(\d{1,4}(?:\.\d{1,4}){0,3})$/.exec(hash);
  if (!match) return null;

  const mode = match[1] as Mode;
  const category = categories.find(({ id }) => id === match[2])?.id;
  if (!category) return null;

  const indices = match[3].split(".").map(Number);
  const lists = parts(mode, category);
  if (indices.length !== lists.length) return null;
  const words = lists.map((list, i) => list[indices[i]]);
  if (words.some((word) => !word)) return null;
  return { mode, category, text: words.join(" ") };
}
