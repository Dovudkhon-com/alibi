import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

export default function CopyButton({ text, iconLabel }: { text: string | null; iconLabel?: string }) {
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
        aria-label={iconLabel}
        onClick={copy}
      >
        {copied ? <Check size={19} /> : <Copy size={18} />}
        {!iconLabel && <span>{copied ? "Copied!" : "Copy"}</span>}
      </button>
      <span role="status" className={message && (iconLabel || !copied) ? "notice" : "sr-only"}>
        {message}
      </span>
    </div>
  );
}
