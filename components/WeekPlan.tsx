"use client"; // runs in the browser, because it reacts to clicks

import { useState } from "react";
import { Button } from "@/components/Button";
import { RecipeCard } from "@/components/RecipeCard";
import type { Recipe } from "@/types/recipe";

export function WeekPlan({
  recipes,
  preselected,
}: {
  recipes: Recipe[]; // the whole catalogue
  preselected: Recipe[]; // the agent's picks, in the week when the page loads
}) {
  // The ids of the recipes in the week. Kept in the browser only, not saved.
  const [inWeek, setInWeek] = useState<string[]>(() =>
    preselected.map((r) => r.id),
  );

  // The agent's picks come first. The order is set once, so cards never move
  // when you toggle them.
  const [ordered] = useState(() => [
    ...preselected,
    ...recipes.filter((r) => !preselected.some((p) => p.id === r.id)),
  ]);

  const included = recipes.filter((r) => inWeek.includes(r.id));
  const n = included.length;
  // An ingredient used in two recipes counts as one item, compared by name.
  const m = new Set(included.flatMap((r) => r.ingredients.map((i) => i.name)))
    .size;

  function toggle(id: string) {
    setInWeek((ids) =>
      ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id],
    );
  }

  return (
    <>
      <main className="mx-auto w-full max-w-300 flex-1 px-6 py-12">
        <h1 className="text-5xl font-bold tracking-tight">
          Your week is ready.
        </h1>
        <p role="status" className="mt-4 text-lg text-muted">
          {n === 0
            ? "No recipes selected. Pick at least one to continue."
            : `${n} ${n === 1 ? "recipe" : "recipes"}, ${m} ${m === 1 ? "item" : "items"}. Review it before anything is ordered.`}
        </p>

        {/* At least 300px per column, so 3 columns at desktop width */}
        <div className="mt-section grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-x-10 gap-y-12">
          {ordered.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              inWeek={inWeek.includes(recipe.id)}
              onToggle={() => toggle(recipe.id)}
            />
          ))}
        </div>
      </main>

      {/* Stays at the bottom of the screen while the page scrolls */}
      <div className="sticky bottom-0 border-t border-border bg-background">
        <div className="mx-auto flex w-full max-w-300 justify-end px-6 py-4">
          {/* No basket screen exists yet, so this button has no destination.
              It never buys anything: the basket is approved in step 2. */}
          <Button variant="primary" disabled={n === 0}>
            {n === 0
              ? "Select a recipe to continue"
              : `Approve ${n} ${n === 1 ? "recipe" : "recipes"} and see the basket`}
          </Button>
        </div>
      </div>
    </>
  );
}
