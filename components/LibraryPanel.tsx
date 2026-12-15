import { ArrowUpRight, Heart, History, Trash2, X } from "lucide-react";
import { useRef, useState } from "react";
import { categories } from "../data/categories";
import { historyLimit, type Library } from "../lib/library";
import type { Excuse } from "../types";
import ShareButton from "./ShareButton";
import CopyButton from "./CopyButton";
import FavoriteButton from "./FavoriteButton";
import type { useLibrary } from "./useLibrary";

type Props = {
  onShare: (item: Excuse) => void;
  library: ReturnType<typeof useLibrary>;
  onSelect: (item: Excuse) => void;
};

export default function LibraryPanel({ library, onSelect, onShare }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [view, setView] = useState<keyof Library>("favorites");
  const [confirmClear, setConfirmClear] = useState(false);
  const favorites = view === "favorites";
  const items = library[view];
  const Icon = favorites ? Heart : History;

  function open(next: keyof Library) {
    setView(next);
    setConfirmClear(false);
    dialog.current?.showModal();
  }

  return (
    <>
      <button className="help" aria-haspopup="dialog" onClick={() => open("favorites")}>
        <Heart size={19} /> <span>Favorites</span>
      </button>
      <button className="help" aria-haspopup="dialog" onClick={() => open("history")}>
        <History size={19} /> <span>History</span>
      </button>
      <dialog ref={dialog} className="library" closedby="any" aria-labelledby="library-title">
        <div className="flex items-center justify-between">
          <h2 id="library-title" className="flex items-center gap-3 text-2xl font-bold">
            <Icon /> {favorites ? "Favorites" : "History"}
          </h2>
          <button className="close" aria-label="Close" onClick={() => dialog.current?.close()}><X /></button>
        </div>
        <p className="library-hint">
          {favorites ? "Your saved excuses" : `Your last ${historyLimit} generated excuses`} on this browser.
        </p>

        {items.length === 0 ? (
          <div className="empty-library text-center">
            <Icon size={36} className="mx-auto mb-4" />
            <h3 className="mb-2 text-lg font-bold">{favorites ? "No favorites yet" : "No history yet"}</h3>
            <p>{favorites ? "Tap the heart on an excuse to save it here." : "Generate an excuse and it’ll appear here."}</p>
          </div>
        ) : (
          <ul className="library-list" key={view}>
            {items.map((item, index) => (
              <li key={favorites ? item.text : index}>
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <span className="mode-label">{item.mode}</span>
                  {categories.find(({ id }) => id === item.category)?.label}
                </div>
                <p className="my-3">{item.text}</p>
                <div className="flex items-center gap-2">
                  <button className="restore mr-auto flex items-center gap-1" onClick={() => {
                    onSelect(item);
                    dialog.current?.close();
                  }}>
                    View <ArrowUpRight size={17} />
                  </button>
                  <FavoriteButton saved={library.isFavorite(item.text)} onToggle={() => library.toggle(item)} />
                  <CopyButton key={item.text} text={item.text} iconLabel="Copy excuse" />
                  <ShareButton item={item} onShare={onShare} />
                </div>
              </li>
            ))}
          </ul>
        )}

        {!favorites && items.length > 0 && (
          <div className="clear-history flex items-center justify-between gap-2">
            {confirmClear ? (
              <>
                <span>Clear history?</span>
                <button onClick={() => setConfirmClear(false)}>Cancel</button>
                <button className="danger" onClick={library.clearHistory}>Clear</button>
              </>
            ) : (
              <button className="danger flex items-center gap-2" onClick={() => setConfirmClear(true)}>
                <Trash2 size={17} /> Clear history
              </button>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
