const steps = ["Recipes", "Basket and price"];

// Shows which of the two approval steps the user is on.
export function Steps({ current }: { current: 1 | 2 }) {
  return (
    <nav aria-label="Approval steps" className="border-b border-border">
      <ol className="flex justify-center gap-6 px-6 py-4">
        {steps.map((name, index) => {
          const isCurrent = index + 1 === current;
          return (
            <li
              key={name}
              aria-current={isCurrent ? "step" : undefined}
              className={isCurrent ? "font-bold" : "text-muted"}
            >
              {index + 1}. {name}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
