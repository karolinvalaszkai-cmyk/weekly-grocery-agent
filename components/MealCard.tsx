import Image from "next/image";
import { useId } from "react";
import { Button, focusRing } from "@/components/Button";
import { StateIcon } from "@/components/StateIcon";
import type { Recipe } from "@/types/recipe";

// Each state brings only the texts it needs. "Working" is not here: a card only
// exists once a meal has been picked (see PlanningStatus).
export type MealCardState =
  | { status: "proposed"; reason: string }
  | { status: "needsInput"; question: string }
  | { status: "edited"; suggested: string; chosen: string }
  | { status: "rejected" }
  | { status: "failed"; problem: string; nextStep: string }
  | { status: "cancelled"; cancelled: string[]; onTheWay: string[] };

// Bold label: the user needs to do something. Regular label: nothing to do.
const labels: Record<
  MealCardState["status"],
  { text: string; bold: boolean }
> = {
  proposed: { text: "Suggested", bold: true },
  needsInput: { text: "Needs your input", bold: true },
  edited: { text: "Changed by you", bold: true },
  rejected: { text: "Removed", bold: false },
  failed: { text: "Something went wrong", bold: true },
  cancelled: { text: "Cancelled", bold: false },
};

export function MealCard({
  recipe,
  state,
  week,
}: {
  recipe: Recipe;
  state: MealCardState;
  // In the weekly view, one button puts the meal in or takes it out of the week.
  // It has its own icon and label, so it replaces the state label and actions.
  week?: { included: boolean; onToggle: () => void };
}) {
  const titleId = useId();
  const label = labels[state.status];
  const removed = state.status === "rejected";
  const faded = removed || week?.included === false;

  const facts = [
    recipe.cookingTimeMinutes && `${recipe.cookingTimeMinutes} min`,
    `${recipe.portions} portions`,
    `${recipe.ingredients.length} ingredients`,
  ].filter(Boolean);

  return (
    <article aria-labelledby={titleId}>
      <Image
        src={recipe.photo}
        alt="" // the meal name is right below
        width={1200}
        height={900}
        className={`aspect-4/3 w-full rounded-xl object-cover ${faded ? "opacity-40" : ""}`}
      />

      {!week && (
        <p
          className={`mt-6 flex items-center gap-2 ${label.bold ? "font-bold" : ""}`}
        >
          <StateIcon status={state.status} />
          {label.text}
        </p>
      )}

      <h3
        id={titleId}
        className={`mt-4 text-3xl font-bold tracking-tight ${removed ? "line-through" : ""}`}
      >
        {recipe.name}
      </h3>
      <p className="mt-2 text-neutral-600">{facts.join(" · ")}</p>

      <div className="mt-6 space-y-6">
        {week && state.status === "proposed" ? (
          <>
            <p>{state.reason}</p>
            <Button
              variant="secondary"
              describedBy={titleId}
              onClick={week.onToggle}
            >
              <StateIcon status={week.included ? "inWeek" : "notInWeek"} />
              {week.included ? "In this week" : "Not this week"}
            </Button>
          </>
        ) : (
          <StateDetails state={state} titleId={titleId} />
        )}
      </div>
    </article>
  );
}

function StateDetails({
  state,
  titleId,
}: {
  state: MealCardState;
  titleId: string;
}) {
  const reasonId = useId();

  switch (state.status) {
    case "proposed":
      return (
        <>
          <p>{state.reason}</p>
          <Actions titleId={titleId} primary="Approve" secondary={["Change"]} />
        </>
      );

    case "needsInput":
      return (
        <>
          <p>{state.question}</p>
          <Actions
            titleId={titleId}
            secondary={["Buy elsewhere", "Swap", "Drop"]}
          />
        </>
      );

    case "edited":
      return (
        <>
          <dl className="grid grid-cols-2 gap-6">
            <div>
              <dt className="text-neutral-600">Agent suggested</dt>
              <dd className="mt-1">{state.suggested}</dd>
            </div>
            <div>
              <dt className="text-neutral-600">You chose</dt>
              <dd className="mt-1 font-bold">{state.chosen}</dd>
            </div>
          </dl>
          <Actions
            titleId={titleId}
            primary="Approve"
            secondary={["Undo change"]}
          />
        </>
      );

    case "rejected":
      return (
        <>
          <div>
            <label htmlFor={reasonId}>Why did you remove it? (optional)</label>
            <input
              id={reasonId}
              type="text"
              className={`mt-2 h-12 w-full rounded-xl border border-black px-4 ${focusRing}`}
            />
          </div>
          <Actions titleId={titleId} secondary={["Save reason", "Put back"]} />
        </>
      );

    case "failed":
      return (
        <>
          <p>{state.problem}</p>
          <p>
            <span className="font-bold">Next step:</span> {state.nextStep}
          </p>
          <Actions titleId={titleId} primary="Choose a new slot" />
        </>
      );

    case "cancelled":
      return (
        <div className="grid grid-cols-2 gap-6">
          <ItemList title="Cancelled" items={state.cancelled} />
          <ItemList title="Already on its way" items={state.onTheWay} />
        </div>
      );
  }
}

function ItemList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="font-bold">{title}</h4>
      <ul className="mt-1">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function Actions({
  titleId,
  primary,
  secondary = [],
}: {
  titleId: string;
  primary?: string;
  secondary?: string[];
}) {
  return (
    <div className="flex flex-wrap gap-3">
      {primary && (
        <Button variant="primary" describedBy={titleId}>
          {primary}
        </Button>
      )}
      {secondary.map((text) => (
        <Button key={text} variant="secondary" describedBy={titleId}>
          {text}
        </Button>
      ))}
    </div>
  );
}
