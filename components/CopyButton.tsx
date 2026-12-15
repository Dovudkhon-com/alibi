import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

export default function CopyButton({ text, daily = false }: { text: string | null; daily?: boolean }) {
  const [feedback, setFeedback] = useState<{ copied: boolean } | null>(null);
  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(null), feedback.copied ? 1500 : 4000);
    return () => clearTimeout(timer);
  }, [feedback]);

  async function copy() {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setFeedback({ copied: true });
    } catch {
      setFeedback({ copied: false });
    }
  }

  const copied = feedback?.copied;
  const message = copied ? "Copied!" : feedback ? "Select the text to copy manually" : "";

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
