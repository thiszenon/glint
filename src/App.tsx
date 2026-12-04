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
/*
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
*/

import { useState } from "react";
import AppShell from "./components/AppShell";
import TrendListItem from "./components/TrendListItem";
import type { Trend } from "./components/TrendListItem";
import type { Screen } from "./components/Sidebar";

const MOCK_TRENDS: Trend[] = [
  {
    id: 1,
    title:
      "Tokio 2.0 announced, with a new scheduler and better async ergonomics",
    source: "HN",
    topic: "Rust",
    score: 94,
    publishedAt: "il y a 2 h",
    isRead: false,
  },
  {
    id: 2,
    title: "A survey of transformer architectures for long-context reasoning",
    source: "arXiv",
    topic: "Transformers",
    score: 87,
    publishedAt: "il y a 5 h",
    isRead: false,
    sourceAvailable: false,
  },
  {
    id: 3,
    title: "Why we rewrote our compiler in Zig",
    source: "GH",
    topic: "Compilers",
    score: 72,
    publishedAt: "hier",
    isRead: true,
  },
  {
    id: 4,
    title:
      "Show HN: a terminal-based RSS reader with keyboard-first navigation",
    source: "HN",
    topic: "Rust",
    score: 68,
    publishedAt: "hier",
    isRead: true,
  },
];

export default function App() {
  const [screen, setScreen] = useState<Screen>("trends");
  const [trends, setTrends] = useState(MOCK_TRENDS);
  const [selectedId, setSelectedId] = useState<number | null>(1);

  const unReadCount = trends.filter((t) => !t.isRead).length;

  function select(id: number) {
    setSelectedId(id);
  }

  function openSource(id: number) {
    console.log("open source for trend", id);
  }

  function markRead(id: number, read: boolean) {
    setTrends((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isRead: read } : t)),
    );
  }

  function navigate(direction: "up" | "down") {
    if (selectedId === null) return;
    const idx = trends.findIndex((t) => t.id === selectedId);
    const next =
      direction === "down"
        ? Math.min(idx + 1, trends.length - 1)
        : Math.max(idx - 1, 0);
    setSelectedId(trends[next].id);
  }

  return (
    <AppShell active={screen} onNavigate={setScreen} unReadCount={unReadCount}>
      {screen === "trends" && (
        <div style={{ padding: 24 }}>
          <h1 style={{ marginTop: 0 }}>Trends</h1>
          <p style={{ color: "var(--text-2)", marginBottom: 24 }}>
            Navigation : <code>j</code> / <code>k</code> ou <code>↑</code> /{" "}
            <code>↓</code> · <code>Entrée</code> lire · <code>o</code> ouvrir la
            source · <code>e</code> marquer lu · <code>u</code> démarquer
          </p>
          <ul
            role="listbox"
            aria-label="Trends"
            style={{ padding: 0, margin: 0 }}
          >
            {trends.map((t) => (
              <TrendListItem
                key={t.id}
                trend={t}
                selected={selectedId === t.id}
                onSelect={select}
                onOpenSource={openSource}
                onMarkRead={markRead}
                onNavigate={navigate}
              />
            ))}
          </ul>
        </div>
      )}

      {screen === "topics" && (
        <div style={{ padding: 24 }}>
          <h1 style={{ marginTop: 0 }}>Topics</h1>
          <p style={{ color: "var(--text-2)" }}>Écran Topics (à venir)</p>
        </div>
      )}

      {screen === "settings" && (
        <div style={{ padding: 24 }}>
          <h1 style={{ marginTop: 0 }}>Réglages</h1>
          <p style={{ color: "var(--text-2)" }}>Écran Réglages (à venir)</p>
        </div>
      )}
    </AppShell>
  );
}
