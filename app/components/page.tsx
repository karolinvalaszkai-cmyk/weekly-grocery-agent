import type { Metadata } from "next";
import { MealCard, type MealCardState } from "@/components/MealCard";
import { PlanningStatus } from "@/components/PlanningStatus";
import recipeData from "@/data/recipes.json";
import type { Recipe } from "@/types/recipe";

export const metadata: Metadata = { title: "Components" };

const recipes: Recipe[] = recipeData;

// Made-up example texts, one per card state. The recipes themselves are real data.
const examples: { title: string; recipeId: string; state: MealCardState }[] = [
  {
    title: "Proposed",
    recipeId: "skagen",
    state: {
      status: "proposed",
      reason: "Picked because it shares dill and mayo with your fish sticks.",
    },
  },
  {
    title: "Needs input",
    recipeId: "svenne-taco",
    state: {
      status: "needsInput",
      question:
        "Salsa verde is not sold at Rewe. Buy elsewhere, swap or drop?",
    },
  },
  {
    title: "Edited",
    recipeId: "svenne-taco",
    state: {
      status: "edited",
      suggested: "Tortillas",
      chosen: "Protein wraps",
    },
  },
  {
    title: "Rejected",
    recipeId: "fish-sticks-dill-sauce",
    state: { status: "rejected" },
  },
  {
    title: "Failed",
    recipeId: "skagen",
    state: {
      status: "failed",
      problem: "Couldn't place the order: delivery slot gone",
      nextStep: "choose a new slot, then approve the basket and price again.",
    },
  },
  {
    title: "Cancelled",
    recipeId: "smash-burger",
    state: {
      status: "cancelled",
      cancelled: ["Bacon", "Cheddar cheese"],
      onTheWay: ["Minced meat", "Burger buns"],
    },
  },
];

export default function ComponentsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-12 lg:py-24">
      <h1 className="text-5xl font-bold tracking-tight">Meal card</h1>
      <p className="mt-4 text-lg text-neutral-600">
        The 7 states a meal can be in while the agent plans and shops.
      </p>

      <section className="mt-12">
        <h2 className="mb-4 text-neutral-600">1. Working</h2>
        <PlanningStatus />
      </section>

      <div className="mt-12 grid gap-x-12 gap-y-24 md:grid-cols-2">
        {examples.map(({ title, recipeId, state }, index) => {
          const recipe = recipes.find((r) => r.id === recipeId);
          if (!recipe) return null;

          return (
            <section key={title}>
              <h2 className="mb-4 text-neutral-600">
                {index + 2}. {title}
              </h2>
              <MealCard recipe={recipe} state={state} />
            </section>
          );
        })}
      </div>
    </main>
  );
}
