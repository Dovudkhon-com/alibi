import { Flame } from "lucide-react";
import { believability, escalate } from "../lib/personality";
import type { Excuse } from "../types";
import { SpyHat } from "./Illustrations";

function Reaction({ mood }: { mood: "confident" | "nervous" | "laughing" | "panic" }) {
  return (
    <svg className="reaction" aria-hidden="true" data-mood={mood} viewBox="41 -6 158 134"
      fill="none" stroke="#162846" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      <path fill="var(--hat)" d="M70 119q6-28 50-28t50 28q-50 13-100 0Z" />
      <path fill="#ffcb99" d="M81 56q-20-2-11 18l12 5q5 25 38 27 32-2 38-27l12-5q9-20-11-18V35H81Z" />
      <path fill="var(--band)" d="M82 93l37 26-29-3-13-15Zm76 0-37 26 29-3 13-15Z" />
      {mood === "confident" ? (
        <>
          <path d="M78 53q42-7 84 0l-4 9q-16 30-34-1h-8q-18 30-34 1Z" fill="#162846" />
          <path d="m94 62 5-5m4 6 6-6m25 5 5-5m4 6 6-6" stroke="#92aedf" />
          <path d="M111 86q15 6 24-6" />
          <path className="glint" d="M161 40q1 15 13 15-12 0-13 15-1-15-13-15 12 0 13-15Z" fill="#ffdd56" strokeWidth="2" />
        </>
      ) : mood === "laughing" ? (
        <>
          <path d="m94 58 14 7-14 6m52-13-14 7 14 6" strokeWidth="6" />
          <path fill="#ff6489" d="M102 78q18 5 36 0-18 39-36 0Z" />
          <path d="M57 70 45 65m12 16-9 2m134-13 12-5m-12 16 9 2" stroke="var(--bright)" />
        </>
      ) : (
        <>
          <g fill="white">
            <circle cx="102" cy="62" r="16" /><circle cx="138" cy="62" r="16" />
          </g>
          <g fill="#162846">
            <circle cx={mood === "panic" ? 102 : 109} cy="64" r="3" />
            <circle cx={mood === "panic" ? 138 : 145} cy="64" r="3" />
          </g>
          {mood === "panic" ? (
            <>
              <ellipse cx="120" cy="90" rx="10" ry="9" fill="#ff6489" />
              <path stroke="#ce3445" strokeWidth="6" d="m177 25 7-15m-1 25 11-4M61 25l-7-15m1 25-11-4" />
            </>
          ) : (
            <>
              <path d="M110 91q10-10 20-2" />
              <path className="sweat" d="M163 58q-20 27 0 27t0-27Z" fill="#75d7ff" strokeWidth="3" />
            </>
          )}
        </>
      )}
      <SpyHat />
    </svg>
  );
}

type Props = { item: Excuse; panic: boolean; onEscalate: (next: Excuse) => void };

export default function ExcuseRating({ item, panic, onEscalate }: Props) {
  const { score, verdict } = believability(item);
  const level = item.escalation?.level ?? 1;
  const next = escalate(item);
  const mood = score >= 70 ? "confident" : score >= 30 ? "nervous" : "laughing";

  return (
    <div className="rating" data-tone={mood}>
      <div className="rating-details flex items-center">
        <Reaction key={item.text} mood={panic ? "panic" : mood} />
        <div className="flex-1 text-left">
          <div className="flex items-center justify-between gap-2 font-bold">
            Believability <span>{score}%</span>
          </div>
          <div role="meter" aria-label="Believability" aria-valuenow={score}
            aria-valuemin={0} aria-valuemax={100} className="meter">
            <div key={item.text} style={{ width: score + "%" }} />
          </div>
          <p>{verdict}</p>
        </div>
      </div>
      <div className="escalation flex items-center">
        <span>Level {level}/4</span>
        <button className="worse flex items-center justify-center gap-1.5"
          disabled={!next} onClick={() => next && onEscalate(next)}>
          <Flame size={17} /> {next ? "Make it worse" : "Max chaos"}
        </button>
      </div>
    </div>
  );
}
