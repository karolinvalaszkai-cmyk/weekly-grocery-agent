// Shown around a button or field when you reach it with the Tab key.
export const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black";

const styles = {
  primary: "bg-black text-white hover:bg-neutral-800",
  secondary: "bg-white hover:bg-neutral-100",
};

export function Button({
  variant,
  describedBy,
  children,
}: {
  variant: keyof typeof styles;
  describedBy?: string; // id of the text that says what the button belongs to
  children: string;
}) {
  return (
    <button
      type="button"
      aria-describedby={describedBy}
      className={`min-h-12 cursor-pointer rounded-xl border border-black px-6 font-medium ${styles[variant]} ${focusRing}`}
    >
      {children}
    </button>
  );
}
