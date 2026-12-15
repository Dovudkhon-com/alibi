"use client";

import { CircleHelp, Dices, Glasses, Laugh, Shuffle, WandSparkles, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { readShareHash } from "../lib/share";
import ShareButton from "./ShareButton";
import ShareDialog from "./ShareDialog";
import { generateExcuse, surpriseMe } from "../lib/generate";
import type { CategoryId, Excuse, Mode } from "../types";
import { Brand, Doodles, Spy } from "./Illustrations";
import FavoriteButton from "./FavoriteButton";
import LibraryPanel from "./LibraryPanel";
import { useLibrary } from "./useLibrary";
import CategoryPicker from "./CategoryPicker";
import CopyButton from "./CopyButton";
import ExcuseOfTheDay from "./ExcuseOfTheDay";

export default function ExcuseApp() {
  const [mode, setMode] = useState<Mode>("realistic");
  const [category, setCategory] = useState<CategoryId>("work");
  const [current, setCurrent] = useState<Excuse | null>(null);
  const [sharing, setSharing] = useState<Excuse | null>(null);
  const excuse = current?.text ?? null;
  const library = useLibrary();
  const help = useRef<HTMLDialogElement>(null);
  const silly = mode === "silly";

  useEffect(() => {
    function openLink() {
      const item = readShareHash(location.hash);
      if (item) {
        setMode(item.mode);
        setCategory(item.category);
        setCurrent(item);
      }
    }
    openLink();
    window.addEventListener("hashchange", openLink);
    return () => window.removeEventListener("hashchange", openLink);
  }, []);

  function clearLink() {
    if (location.hash.startsWith("#v1/")) {
      history.replaceState(history.state, "", location.pathname + location.search);
    }
  }

  function generate(surprise = false) {
    const item = surprise
      ? surpriseMe(excuse)
      : { mode, category, text: generateExcuse(mode, category, excuse) };
    restore(item);
    library.record(item);
  }

  function restore(item: Excuse) {
    clearLink();
    setMode(item.mode);
    setCategory(item.category);
    setCurrent(item);
  }

  function switchMode(next: Mode) {
    if (next === mode) return;
    clearLink();
    setMode(next);
    setCurrent(null);
  }

  return (
    <div className="alibi min-h-dvh" data-theme={mode}>
      <header className="mx-auto flex items-center justify-between">
        <div className="brand flex items-center">
          <Brand />
          Alibi<span>.</span>
        </div>
        <div className="tools flex items-center">
          <LibraryPanel onShare={setSharing} library={library} onSelect={restore} />
          <button className="help" aria-haspopup="dialog" onClick={() => help.current?.showModal()}>
            <CircleHelp size={19} /> <span>How it works</span>
          </button>
        </div>
        <dialog closedby="any" ref={help} aria-labelledby="help-title" className="m-auto">
          <div className="flex items-center justify-between">
            <h2 id="help-title" className="text-2xl font-bold">How it works</h2>
            <button className="close" aria-label="Close" onClick={() => help.current?.close()}><X /></button>
          </div>
          <ol className="my-5 list-decimal space-y-2 pl-5">
            <li>Choose Realistic for a believable excuse or Silly for something absurd.</li>
            <li>Pick a category and generate an excuse. Or let Surprise me pick both for you.</li>
            <li>Copy the text, save it with the heart, or share a link to the exact excuse.</li>
            <li>History keeps your last 20 results in this browser. Clearing it keeps your favorites.</li>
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
            clearLink();
            setCategory(next);
            setCurrent(null);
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
              onClick={() => generate()}
            >
              {excuse ? <Shuffle size={21} /> : <WandSparkles size={21} />}
              {excuse ? "Generate again" : silly ? "Generate chaos" : "Generate excuse"}
            </button>
            <button className="surprise flex items-center justify-center gap-2" onClick={() => generate(true)}>
              <Dices size={21} /> Surprise me
            </button>
            <FavoriteButton
              disabled={!current}
              saved={!!current && library.isFavorite(current.text)}
              onToggle={() => current && library.toggle(current)}
            />
            <CopyButton key={excuse} text={excuse} />
            <ShareButton item={current} onShare={setSharing} />
          </div>
        </section>
        <ExcuseOfTheDay onShare={setSharing} mode={mode} isFavorite={library.isFavorite} onToggle={library.toggle} />
        {library.temporary && (
          <p role="status" className="mt-4 text-sm">
            Browser storage is unavailable. Changes will only last until you reload.
          </p>
        )}
      </main>
      {sharing && <ShareDialog item={sharing} onClose={() => setSharing(null)} />}
    </div>
  );
}
