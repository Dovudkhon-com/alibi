"use client";

import { CircleHelp, Glasses, Laugh, Shuffle, WandSparkles, X } from "lucide-react";
import { useRef, useState } from "react";
import { generateExcuse } from "../lib/generate";
import type { CategoryId, Mode } from "../types";
import { Brand, Doodles, Spy } from "./Illustrations";
import CategoryPicker from "./CategoryPicker";
import CopyButton from "./CopyButton";
import ExcuseOfTheDay from "./ExcuseOfTheDay";

export default function ExcuseApp() {
  const [mode, setMode] = useState<Mode>("realistic");
  const [category, setCategory] = useState<CategoryId>("work");
  const [excuse, setExcuse] = useState<string | null>(null);
  const help = useRef<HTMLDialogElement>(null);
  const silly = mode === "silly";

  function switchMode(next: Mode) {
    if (next === mode) return;
    setMode(next);
    setExcuse(null);
  }

  return (
    <div className="alibi min-h-dvh" data-theme={mode}>
      <header className="mx-auto flex items-center justify-between">
        <div className="brand flex items-center">
          <Brand />
          Alibi<span>.</span>
        </div>
        <button className="help flex items-center gap-2" aria-haspopup="dialog" onClick={() => help.current?.showModal()}>
          <CircleHelp size={18} /> How it works
        </button>
        <dialog closedby="any" ref={help} aria-labelledby="help-title" className="m-auto">
          <div className="flex items-center justify-between">
            <h2 id="help-title" className="text-2xl font-bold">How it works</h2>
            <button aria-label="Close" onClick={() => help.current?.close()}><X /></button>
          </div>
          <ol className="my-5 list-decimal space-y-2 pl-5">
            <li>Choose Realistic for a believable excuse or Silly for something absurd.</li>
            <li>Pick a category and generate an excuse. Try again for a different one.</li>
            <li>Use Copy to put your favorite on the clipboard.</li>
          </ol>
          <p>Each mode also has a daily pick, shared worldwide and refreshed at midnight UTC.</p>
        </dialog>
      </header>

      <main className="relative mx-auto text-center">
        <Doodles />
        <h1>Need an <span>excuse?
          <svg viewBox="0 0 240 16" aria-hidden="true" preserveAspectRatio="none">
            <path fill="currentColor" d="M2 12Q96 -8 231 7Q243 10 236 12Q125 4 7 16Q-2 16 2 12" />
          </svg>
        </span></h1>
        <div className="modes inline-flex" role="group" aria-label="Mode">
          <button aria-pressed={!silly} onClick={() => switchMode("realistic")}>
            <Glasses size={21} /> Realistic
          </button>
          <button aria-pressed={silly} onClick={() => switchMode("silly")}>
            <Laugh size={20} /> Silly
          </button>
        </div>

        <section className="generator" aria-label="Excuse generator">
          <CategoryPicker value={category} onChange={(next) => {
            if (category === next) return;
            setCategory(next);
            setExcuse(null);
          }} />
          <div className="result flex flex-col items-center justify-center" aria-live="polite" aria-atomic="true">
            {excuse ? (
              <p key={excuse} className="sentence">{excuse}</p>
            ) : (
              <>
                <Spy silly={silly} />
                <p className="placeholder">
                  {silly ? "Your wild excuse will appear here" : "Your excuse will appear here"}
                </p>
              </>
            )}
          </div>
          <div className="actions flex">
            <button
              className="generate flex flex-1 items-center justify-center gap-2.5"
              onClick={() => setExcuse(generateExcuse(mode, category, excuse))}
            >
              {excuse ? <Shuffle size={21} /> : <WandSparkles size={21} />}
              {excuse ? "Generate again" : silly ? "Generate chaos" : "Generate excuse"}
            </button>
            <CopyButton key={excuse} text={excuse} />
          </div>
        </section>
        <ExcuseOfTheDay mode={mode} />
      </main>
    </div>
  );
}
