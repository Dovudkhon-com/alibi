import type { categories } from "./data/categories";

export type Mode = "realistic" | "silly";
export type CategoryId = (typeof categories)[number]["id"];
export type RealisticData = Record<CategoryId, string[]>;
export type SillyData = {
  openings: string[];
  twists: string[];
  byCategory: Record<CategoryId, { subjects: string[]; actions: string[] }>;
};

export type Excuse = {
  text: string;
  mode: Mode;
  category: CategoryId;
  escalation?: { original: string; level: 2 | 3 | 4 };
};
