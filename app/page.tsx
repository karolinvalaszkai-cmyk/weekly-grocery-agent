import { cacheLife } from "next/cache";
import { Steps } from "@/components/Steps";
import { WeekPlan } from "@/components/WeekPlan";
import recipeData from "@/data/recipes.json";
import { isoWeek, pickWeek } from "@/lib/pickWeek";
import type { Recipe } from "@/types/recipe";

const recipes: Recipe[] = recipeData;

// Reads today's date. Next.js remembers the answer for up to an hour, so the
// page stays fast and the new week shows up soon after Monday starts.
async function getThisWeek() {
  "use cache";
  cacheLife("hours");
  return isoWeek(new Date());
}

export default async function WeekPage() {
  const preselected = pickWeek(recipes, await getThisWeek());

  return (
    <>
      <Steps current={1} />
      <WeekPlan recipes={recipes} preselected={preselected} />
    </>
  );
}
