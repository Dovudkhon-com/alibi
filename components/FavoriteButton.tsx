import { Heart } from "lucide-react";

type Props = {
  saved: boolean;
  onToggle: () => void;
  disabled?: boolean;
};

export default function FavoriteButton({ saved, onToggle, disabled }: Props) {
  const label = saved ? "Saved. Remove from favorites" : "Save to favorites";
  return (
    <button
      className="favorite"
      data-saved={saved}
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onToggle}
    >
      <Heart size={20} fill={saved ? "currentColor" : "none"} />
      <span>{saved ? "Saved" : "Save"}</span>
    </button>
  );
}
