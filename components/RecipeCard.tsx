import { useId } from "react";
import { Button } from "@/components/Button";
import { StateIcon } from "@/components/StateIcon";
import type { Recipe } from "@/types/recipe";

// One recipe in the weekly overview gallery. Whether it is in the week is shown
// with an icon, a label, font weight and a black ring around the photo, never
// colour alone.
export function RecipeCard({
  recipe,
  inWeek,
  onToggle,
}: {
  recipe: Recipe;
  inWeek: boolean;
  onToggle: () => void;
}) {
  const titleId = useId();
  const count = recipe.ingredients.length;

  return (
    <article aria-labelledby={titleId} className="flex flex-col">
      {/* Grey photo area until real photos are chosen */}
      <div
        className={`aspect-4/3 w-full rounded-base bg-placeholder ${inWeek ? "ring-2 ring-black" : ""}`}
      />

      <h2 id={titleId} className="mt-5 text-2xl font-bold tracking-tight">
        {recipe.name}
      </h2>
      <p className="mt-2 text-muted">
        {recipe.portions} portions · {count}{" "}
        {count === 1 ? "ingredient" : "ingredients"}
      </p>

      {/* mt-auto pushes the button down, so buttons line up along each row */}
      <div className="mt-auto pt-4">
        <Button
          variant="secondary"
          size="toggle"
          pressed={inWeek}
          label={`${recipe.name}: ${inWeek ? "in this week" : "not this week"}`}
          onClick={onToggle}
        >
          <StateIcon status={inWeek ? "inWeek" : "notInWeek"} size="sm" />
          <span className={inWeek ? "font-bold" : "font-normal"}>
            {inWeek ? "In this week" : "Not this week"}
          </span>
        </Button>
      </div>
    </article>
  );
}
