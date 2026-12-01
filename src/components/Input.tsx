import { useId } from "react";
import type { InputHTMLAttributes } from "react";
import "./Input.css";

export type InputSize = "compact" | "standard" | "cta";
interface InputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "size"
> {
  label: string;
  error?: string;
  hint?: string;
  inputsize?: InputSize;
}

export default function Input({
  label,
  error,
  hint,
  id,
  inputsize = "standard",
  className = "",
  ...rest
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;

  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  const classes = [
    "input-field",
    `input-field-${inputsize}`,
    error ? "input-field-error" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="input-root">
      <label htmlFor={inputId} className="input-label">
        {label}
      </label>
      <input
        id={inputId}
        className={classes}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        {...rest}
      />
      {hint && !error && (
        <p id={hintId} className="input-hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="input-error">
          {error}
        </p>
      )}
    </div>
  );
}
