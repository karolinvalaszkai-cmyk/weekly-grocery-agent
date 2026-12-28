import type { ReactNode } from "react";

// Shown around a button or field when you reach it with the Tab key.
export const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black";

const styles = {
  primary: "bg-black text-white hover:bg-primary-hover",
  secondary: "bg-white hover:bg-surface",
};

// "toggle" is the fixed-size on/off button on recipe cards. Its label sets its
// own font weight, so it can show the state.
const sizes = {
  default: "min-h-12 px-6 font-medium",
  toggle: "h-11 w-[167px]",
};

export function Button({
  variant,
  size = "default",
  describedBy,
  label,
  pressed,
  onClick,
  disabled,
  children,
}: {
  variant: keyof typeof styles;
  size?: keyof typeof sizes;
  describedBy?: string; // id of the text that says what the button belongs to
  label?: string; // read out by screen readers instead of the visible text
  pressed?: boolean; // only for on/off buttons: tells screen readers if it is on
  onClick?: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-describedby={describedBy}
      aria-label={label}
      aria-pressed={pressed}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-base border border-black disabled:cursor-not-allowed disabled:border-surface-strong disabled:bg-surface-strong disabled:text-muted ${sizes[size]} ${styles[variant]} ${focusRing}`}
    >
      {children}
    </button>
  );
}
