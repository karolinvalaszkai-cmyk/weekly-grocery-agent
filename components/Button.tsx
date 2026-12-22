import type { ReactNode } from "react";

// Shown around a button or field when you reach it with the Tab key.
export const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black";

const styles = {
  primary: "bg-black text-white hover:bg-primary-hover",
  secondary: "bg-white hover:bg-surface",
};

export function Button({
  variant,
  describedBy,
  onClick,
  disabled,
  children,
}: {
  variant: keyof typeof styles;
  describedBy?: string; // id of the text that says what the button belongs to
  onClick?: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-describedby={describedBy}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-base border border-black px-6 font-medium disabled:cursor-not-allowed disabled:border-surface-strong disabled:bg-surface-strong disabled:text-muted ${styles[variant]} ${focusRing}`}
    >
      {children}
    </button>
  );
}
