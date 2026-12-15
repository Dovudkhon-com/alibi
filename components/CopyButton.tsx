import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

export default function CopyButton({ text, daily = false }: { text: string | null; daily?: boolean }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), status === "copied" ? 1500 : 4000);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  const copied = status === "copied";
  const message = copied ? "Copied!" : status === "error" ? "Select the text to copy manually" : "";

  return (
    <div className="relative">
      <button
        className="copy flex items-center justify-center gap-2"
        disabled={!text}
        aria-label={daily ? "Copy excuse of the day" : undefined}
        onClick={copy}
      >
        {copied ? <Check size={19} /> : <Copy size={18} />}
        {!daily && (copied ? "Copied!" : "Copy")}
      </button>
      <span role="status" className={message && (daily || !copied) ? "notice" : "sr-only"}>
        {message}
      </span>
    </div>
  );
}
