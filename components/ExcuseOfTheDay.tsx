import { useEffect, useState } from "react";
import { getDailyEntry } from "../lib/daily";
import type { Excuse, Mode } from "../types";
import FavoriteButton from "./FavoriteButton";
import ShareButton from "./ShareButton";
import CopyButton from "./CopyButton";
import { Sun } from "./Illustrations";

type Props = {
  onShare: (item: Excuse) => void;
  mode: Mode;
  isFavorite: (text: string) => boolean;
  onToggle: (item: Excuse) => void;
};

export default function ExcuseOfTheDay({ mode, isFavorite, onToggle, onShare }: Props) {
  const [date, setDate] = useState<Date | null>(null);
  useEffect(() => {
    let timer: number;
    function refresh() {
      clearTimeout(timer);
      const now = new Date();
      setDate(now);
      const midnight = new Date(now).setUTCHours(24, 0, 0, 0);
      timer = window.setTimeout(refresh, midnight - now.getTime());
    }
    refresh();
    // A background tab may have slept through midnight.
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  const daily = date && getDailyEntry(mode, date);
  return (
    <aside className="daily flex items-center text-left" aria-labelledby="daily-heading">
      <Sun />
      <div className="flex-1">
        <h2 id="daily-heading">Excuse of the day</h2>
        <p>{daily?.text}</p>
      </div>
      <div className="flex gap-2">
        <FavoriteButton
          disabled={!daily}
          saved={!!daily && isFavorite(daily.text)}
          onToggle={() => daily && onToggle(daily)}
        />
        <CopyButton key={daily?.text} text={daily?.text ?? null} iconLabel="Copy excuse of the day" />
        <ShareButton item={daily} onShare={onShare} />
      </div>
    </aside>
  );
}
