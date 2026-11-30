/*
import TopicsPage from "./components/TopicsPage";
import "./App.css";

export default function App() {
  return (
    <main className="app">
      <TopicsPage />
    </main>
  );
} */
import { useState } from "react";
import GlintMark from "./components/GlintMark";
import type { GlintState } from "./components/GlintMark";
import "./App.css";

const STATES: GlintState[] = [
  "idle",
  "fetching",
  "new",
  "error",
  "pause",
  "out_of_window",
];

export default function App() {
  const [tick, setTick] = useState(0);

  return (
    <main className="app">
      <h1>GlintMark</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 24,
          padding: 24,
          background: "var(--surface-1)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
        }}
      >
        {STATES.map((s) => (
          <div key={s} style={{ textAlign: "center" }}>
            <GlintMark state={s} size={48} eventTick={tick} />
            <div style={{ fontSize: "var(--text-small)", marginTop: 8 }}>
              {s}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 24 }}>
        <button onClick={() => setTick((n) => n + 1)}>Trigger balayage</button>
        <span style={{ marginLeft: 12 }}>
          (déclenche <code>data-event="new"</code> pendant 1 s sur les 6)
        </span>
      </div>
    </main>
  );
}
