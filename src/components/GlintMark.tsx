import { useEffect, useState } from "react";
import "./GlintMark.css";

export type GlintState =
  | "idle"
  | "fetching"
  | "new"
  | "error"
  | "pause"
  | "out_of_window";

interface GlintMarkProps {
  state: GlintState;
  size?: number;
  /** Triggers the sweep animation once (1000 ms) */
  eventTick?: number;
}

export default function GlintMark({
  state,
  size = 24,
  eventTick = 0,
}: GlintMarkProps) {
  const [sweeping, setSweeping] = useState(false);

  useEffect(() => {
    if (eventTick === 0) return;
    setSweeping(true);
    const t = window.setTimeout(() => setSweeping(false), 1000);
    return () => window.clearTimeout(t);
  }, [eventTick]);

  const dataEvent = sweeping ? "new" : undefined;

  return (
    <svg
      className="glint"
      data-state={state}
      data-event={dataEvent}
      viewBox="0 0 64 64"
      width={size}
      height={size}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="gl-band">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".85" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask
          id="gl-ring"
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="64"
          height="64"
        >
          <circle
            cx="32"
            cy="32"
            r="18"
            fill="none"
            stroke="#fff"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="94.3 18.8"
            transform="rotate(-15 32 32)"
          />
        </mask>
      </defs>
      <circle
        cx="32"
        cy="32"
        r="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray="94.3 18.8"
        transform="rotate(-15 32 32)"
      />

      <g mask="url(#gl-ring)">
        <g transform="rotate(-30 32 32)">
          <rect
            className="sweep"
            x="-24"
            y="-16"
            width="24"
            height="96"
            fill="var(--surface-0)"
          />
        </g>
      </g>

      <circle
        className="wave"
        cx="44.7"
        cy="19.3"
        r="4.5"
        fill="none"
        stroke="var(--eclat)"
        strokeWidth="1.5"
      />

      <circle className="dot" cx="44.7" cy="19.3" r="4.5" />
      <rect className="pause-a" x="24" y="22" width="6" height="20" />
      <rect className="pause-b" x="34" y="22" width="6" height="20" />
      <rect
        className="error-diamond"
        x="38"
        y="12.7"
        width="9"
        height="9"
        transform="rotate(45 42.5 17.2)"
      />
    </svg>
  );
}
