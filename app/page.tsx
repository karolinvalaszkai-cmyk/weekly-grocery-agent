import { Steps } from "@/components/Steps";
import { WeekPlan, type Suggestion } from "@/components/WeekPlan";
import recipeData from "@/data/recipes.json";
import type { Recipe } from "@/types/recipe";

const recipes: Recipe[] = recipeData;

// A made-up week. Later, the agent will pick the meals and write the reasons.
const reasons: Record<string, string> = {
  skagen: "Picked because it shares dill and mayo with the fish sticks.",
  "fish-sticks-dill-sauce":
    "Picked because it uses the rest of the dill from the Skagen.",
  "svenne-taco": "Picked because the other two meals are fish and seafood.",
};

const suggestions: Suggestion[] = Object.entries(reasons).flatMap(
  ([id, reason]) => {
    const recipe = recipes.find((r) => r.id === id);
    return recipe ? [{ recipe, reason }] : [];
  },
);

export default function WeekPage() {
  return (
    <>
      <Steps current={1} />
      <WeekPlan suggestions={suggestions} />
    </>
  );
}
