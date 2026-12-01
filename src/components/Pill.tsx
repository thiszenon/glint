import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Pill.css";

export type PillVariant = "topic" | "source";

interface PillProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: PillVariant;
  active?: boolean;
  children?: ReactNode;
}

export default function Pill({
  variant = "topic",
  active = false,
  className = "",
  children,
  ...rest
}: PillProps) {
  const classes = [
    "pill",
    `pill-${variant}`,
    active ? "pill-active" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
