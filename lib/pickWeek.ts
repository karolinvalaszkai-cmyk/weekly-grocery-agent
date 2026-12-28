import type { Recipe } from "@/types/recipe";

// A stand-in for the agent: picks two recipes from different categories and
// rotates them week by week. No storage needed, so the same week always gives
// the same picks, on every device.

const DAY = 24 * 60 * 60 * 1000;
const FIRST_MONDAY = Date.UTC(2024, 0, 1); // 1 January 2024 was a Monday

// How many weeks have passed since FIRST_MONDAY. It goes up by one every
// Monday and never resets at New Year, so the rotation keeps going.
export function weeksSinceStart(date: Date): number {
  const today = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.floor((today - FIRST_MONDAY) / (7 * DAY));
}

export function pickWeek(
  recipes: Recipe[],
  week: number,
): { recipe: Recipe; reason: string }[] {
  // Group the recipes by category, for example all the pasta together.
  const groups = new Map<string, Recipe[]>();
  for (const recipe of recipes) {
    if (!recipe.category) continue;
    groups.set(recipe.category, [
      ...(groups.get(recipe.category) ?? []),
      recipe,
    ]);
  }

  // Alphabetical order: fish, minced meat, pasta, steak.
  const categories = [...groups.keys()].sort();
  if (categories.length < 2) return [];

  // Two categories next to each other in that order, one step on each week:
  // fish + minced meat, then minced meat + pasta, then pasta + steak, ...
  const first = categories[week % categories.length];
  const second = categories[(week + 1) % categories.length];

  // Within a category, the next recipe each week. So if pasta comes up two
  // weeks in a row, it is a different pasta.
  return [
    [first, second],
    [second, first],
  ].map(([category, other]) => {
    const group = groups.get(category)!;
    return {
      recipe: group[week % group.length],
      reason: `Picked for variety: ${category} this week, next to ${other}.`,
    };
  });
}
