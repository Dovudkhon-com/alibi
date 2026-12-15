import { useEffect, useState } from "react";
import { addToHistory, parseLibrary, toggleFavorite, type Library } from "../lib/library";
import type { Excuse } from "../types";

const storageKey = "alibi.library.v1";

export function useLibrary() {
  const [library, setLibrary] = useState<Library>({ favorites: [], history: [] });
  const [temporary, setTemporary] = useState(false);

  useEffect(() => {
    function load(event?: StorageEvent) {
      if (event?.key && event.key !== storageKey) return;
      try {
        setLibrary(parseLibrary(localStorage.getItem(storageKey)));
      } catch {
        setTemporary(true);
      }
    }

    load();
    window.addEventListener("storage", load);
    return () => window.removeEventListener("storage", load);
  }, []);

  function save(next: Library) {
    setLibrary(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setTemporary(false);
    } catch {
      setTemporary(true);
    }
  }

  return {
    ...library,
    temporary,
    record: (item: Excuse) => save(addToHistory(library, item)),
    toggle: (item: Excuse) => save(toggleFavorite(library, item)),
    clearHistory: () => save({ ...library, history: [] }),
    isFavorite: (text: string) => library.favorites.some((item) => item.text === text),
  };
}
