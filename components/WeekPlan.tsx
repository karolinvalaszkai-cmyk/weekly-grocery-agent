"use client"; // runs in the browser, because it reacts to clicks

import { useState } from "react";
import { Button } from "@/components/Button";
import { MealCard } from "@/components/MealCard";
import type { Recipe } from "@/types/recipe";

export type Suggestion = { recipe: Recipe; reason: string };

export function WeekPlan({ suggestions }: { suggestions: Suggestion[] }) {
  // The ids of the recipes the user has taken out of the week.
  const [leftOut, setLeftOut] = useState<string[]>([]);

  const included = suggestions.filter((s) => !leftOut.includes(s.recipe.id));
  // An ingredient used in two recipes, such as dill, counts as one item.
  const items = new Set(
    included.flatMap((s) => s.recipe.ingredients.map((i) => i.nameDe)),
  );

  function toggle(id: string) {
    setLeftOut((ids) =>
      ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id],
    );
  }

  return (
    <>
      <main className="mx-auto w-full max-w-screen-2xl flex-1 px-6 py-12 lg:px-12">
        <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
          Your week is ready.
        </h1>
        <p role="status" className="mt-4 text-lg text-neutral-600">
          {included.length} {included.length === 1 ? "recipe" : "recipes"},{" "}
          {items.size} items. Review it before anything is ordered.
        </p>

        {/* Only read out by screen readers, so the headings have an order */}
        <h2 className="sr-only">Suggested recipes</h2>
        <div className="mt-12 grid gap-12 lg:grid-cols-3">
          {suggestions.map(({ recipe, reason }) => (
            <MealCard
              key={recipe.id}
              recipe={recipe}
              state={{ status: "proposed", reason }}
              week={{
                included: !leftOut.includes(recipe.id),
                onToggle: () => toggle(recipe.id),
              }}
            />
          ))}
        </div>
      </main>

      {/* Stays at the bottom of the screen while the page scrolls */}
      <div className="sticky bottom-0 border-t border-neutral-200 bg-white">
        <div className="mx-auto grid w-full max-w-screen-2xl px-6 py-4 lg:justify-end lg:px-12">
          <Button variant="primary" disabled={included.length === 0}>
            {included.length === 0
              ? "Add a recipe to continue"
              : "Approve recipes"}
          </Button>
        </div>
      </div>
    </>
  );
}
