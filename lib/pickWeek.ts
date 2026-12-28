import type { Recipe } from "@/types/recipe";

// A stand-in for the agent: picks two recipes from different categories and
// rotates them week by week. No storage needed, so the same week always gives
// the same picks, on every device. Swap this file out when the agent is real.

const DAY = 24 * 60 * 60 * 1000;

// The ISO week number, 1 to 53. Weeks start on Monday, and week 1 is the week
// with the year's first Thursday in it.
export function isoWeek(date: Date): number {
  const day = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()),
  );
  // Move to the Thursday of this week: its year is the week's year.
  day.setUTCDate(day.getUTCDate() + 4 - (day.getUTCDay() || 7));
  const yearStart = Date.UTC(day.getUTCFullYear(), 0, 1);
  return Math.ceil(((day.getTime() - yearStart) / DAY + 1) / 7);
}

export function pickWeek(recipes: Recipe[], week: number): Recipe[] {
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
  // They are never the same category.
  const first = categories[week % categories.length];
  const second = categories[(week + 1) % categories.length];

  // Within a category, the next recipe each week. So if pasta comes up two
  // weeks in a row, it is a different pasta.
  return [first, second].map((category) => {
    const group = groups.get(category)!;
    return group[week % group.length];
  });
}
