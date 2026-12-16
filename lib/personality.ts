import { realisticEndings, sillyEndings } from "../data/escalations";
import { realistic } from "../data/realistic";
import { silly } from "../data/silly";
import type { Excuse } from "../types";
import { seededRandom } from "./rng";

export function escalate(item: Excuse): Excuse | null {
  const original = item.escalation?.original ?? item.text;
  const previous = item.escalation?.level ?? 1;
  if (previous === 4) return null;
  const level = (previous + 1) as 2 | 3 | 4;
  const realisticMode = item.mode === "realistic";
  const endings = realisticMode
    ? realisticEndings[item.category][realistic[item.category].indexOf(original)]
    : sillyEndings[silly.twists.findIndex((twist) => original.endsWith(twist))];
  if (!endings) return null;

  // Replace the follow-up so later levels stay short enough to send.
  const setup = realisticMode ? original.match(/^.*?[.?!](?= |$)/)?.[0] ?? original : original;
  return { ...item, escalation: { original, level }, text: setup + " " + endings[level - 2] };
}

export function verdict(score: number) {
  if (score >= 90) return "Almost bulletproof";
  if (score >= 70) return "Pretty convincing";
  if (score >= 50) return "Might work";
  if (score >= 30) return "Prepare for questions";
  return "Start packing your desk";
}

// The scores are a joke. Use distinct ranges so each step always scores lower.
export function believability(item: Excuse) {
  const level = item.escalation?.level ?? 1;
  const ranges = item.mode === "realistic"
    ? [[66, 99], [40, 65], [15, 39], [1, 14]]
    : [[12, 35], [7, 11], [3, 6], [0, 2]];
  const [min, max] = ranges[level - 1];
  const score = min + Math.floor(seededRandom(item.text)() * (max - min + 1));
  return { score, verdict: verdict(score) };
}
