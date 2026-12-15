import { Share2 } from "lucide-react";
import type { Excuse } from "../types";

type Props = {
  item: Excuse | null;
  onShare: (item: Excuse) => void;
};

export default function ShareButton({ item, onShare }: Props) {
  return (
    <button
      className="share"
      aria-label="Share excuse"
      title="Share excuse"
      aria-haspopup="dialog"
      disabled={!item}
      onClick={() => item && onShare(item)}
    >
      <Share2 size={19} />
      <span>Share</span>
    </button>
  );
}
