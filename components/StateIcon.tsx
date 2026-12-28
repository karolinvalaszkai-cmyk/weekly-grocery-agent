const circle = "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z";

// One line drawing per state. The shapes differ, so they work without colour.
const drawings = {
  working: "M21 12a9 9 0 1 1-6-8.5",
  proposed:
    "M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z",
  needsInput: `${circle}M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.7M12 17h.01`,
  edited: "M4 20l1-4L16.5 4.5l3 3L8 19z",
  rejected: "M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13",
  failed: "M12 4 2.5 20h19zM12 10v4M12 17h.01",
  cancelled: `${circle}M9 9h6v6H9z`,
  inWeek: "M5 12.5l4.5 4.5L19 7.5",
  notInWeek: "M12 5v14M5 12h14",
};

export type Status = keyof typeof drawings;

export function StateIcon({
  status,
  size = "md",
}: {
  status: Status;
  size?: "sm" | "md"; // sm is 16px, for small buttons
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true" // the label next to it says the same thing
      className={`${size === "sm" ? "size-4" : "size-6"} shrink-0 ${status === "working" ? "motion-safe:animate-spin" : ""}`}
    >
      <path d={drawings[status]} />
    </svg>
  );
}
