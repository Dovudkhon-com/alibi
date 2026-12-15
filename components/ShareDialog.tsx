import { Share2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { shareHash } from "../lib/share";
import type { Excuse } from "../types";
import CopyButton from "./CopyButton";

export default function ShareDialog({ item, onClose }: { item: Excuse; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [failed, setFailed] = useState(false);
  // This dialog only mounts in response to a click in the browser.
  const hash = shareHash(item);
  const url = hash && new URL(hash, location.origin + location.pathname).href;

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  async function share() {
    if (!url) return;
    try {
      await navigator.share({ title: "Alibi", text: item.text, url });
      dialog.current?.close();
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setFailed(true);
    }
  }

  return (
    <dialog ref={dialog} closedby="any" className="share-dialog m-auto" aria-labelledby="share-title" onClose={onClose}>
      <div className="flex items-center justify-between">
        <h2 id="share-title" className="text-2xl font-bold">Share excuse</h2>
        <button className="close" aria-label="Close" onClick={() => dialog.current?.close()}><X /></button>
      </div>
      <p className="my-4">{item.text}</p>
      {url ? (
        <>
          <input
            className="mb-3 w-full rounded-xl border p-3"
            aria-label="Excuse link"
            value={url}
            readOnly
            onFocus={(event) => event.target.select()}
          />
          <div className="flex flex-wrap gap-2">
            <CopyButton text={url} label="Copy link" />
            {typeof navigator.share === "function" && (
              <button className="native-share flex items-center justify-center gap-2" onClick={share}>
                <Share2 size={18} /> Share…
              </button>
            )}
          </div>
          {failed && <p role="status" className="mt-3">Sharing is unavailable. Copy the link instead.</p>}
        </>
      ) : (
        <>
          <p className="mb-3">This saved excuse no longer has a link. You can still copy the text.</p>
          <CopyButton text={item.text} />
        </>
      )}
    </dialog>
  );
}
