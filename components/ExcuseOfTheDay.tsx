import { useEffect, useState } from "react";
import { getExcuseOfTheDay } from "../lib/daily";
import type { Mode } from "../types";
import CopyButton from "./CopyButton";
import { Sun } from "./Illustrations";

export default function ExcuseOfTheDay({ mode }: { mode: Mode }) {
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

  const daily = date && getExcuseOfTheDay(mode, date);
  return (
    <aside className="daily flex items-center text-left" aria-labelledby="daily-heading">
      <Sun />
      <div className="flex-1">
        <h2 id="daily-heading">Excuse of the day</h2>
        <p>{daily}</p>
      </div>
      <CopyButton key={daily} text={daily} daily />
    </aside>
  );
}
