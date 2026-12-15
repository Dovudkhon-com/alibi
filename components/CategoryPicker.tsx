import { BriefcaseBusiness, Dumbbell, GraduationCap, House, Users } from "lucide-react";
import { categories } from "../data/categories";
import type { CategoryId } from "../types";

const options = {
  work: [BriefcaseBusiness, "Work"],
  school: [GraduationCap, "School"],
  social: [Users, "Friends"],
  health: [Dumbbell, "Gym"],
  family: [House, "Family"],
} as const;

type Props = {
  value: CategoryId;
  onChange: (category: CategoryId) => void;
};

export default function CategoryPicker({ value, onChange }: Props) {
  return (
    <div className="categories grid grid-cols-5" role="group" aria-label="Category">
      {categories.map(({ id, label }) => {
        const [Icon, name] = options[id];
        return (
          <button key={id} title={label} aria-pressed={id === value} onClick={() => onChange(id)}>
            <Icon size={19} />
            {name}
          </button>
        );
      })}
    </div>
  );
}
