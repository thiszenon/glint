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
import Button from "./components/Button";
import EmptyState from "./components/EmptyState";
import ErrorBanner from "./components/ErrorBanner";
import Toast from "./components/Toast";
import Dialog from "./components/Dialog";
import type { Screen } from "./components/Sidebar";

export default function App() {
  const [screen, setScreen] = useState<Screen>("trends");
  const [showDialog, setShowDialog] = useState(false);
  const [showToast, setShowToast] = useState(false);

  return (
    <AppShell active={screen} onNavigate={setScreen} unReadCount={0}>
      <div
        style={{
          padding: 24,
          display: "flex",
          flexDirection: "column",
          gap: 32,
        }}
      >
        <section>
          <h2>ErrorBanner</h2>
          <ErrorBanner
            message="« GitHub » ne répond pas (délai dépassé). Les autres sources continuent ; vos trends restent lisibles."
            onRetry={() => alert("Retry")}
            onDismiss={() => alert("Dismiss")}
          />
        </section>

        <section>
          <h2>EmptyState</h2>
          <div style={{ border: "1px solid var(--border)", borderRadius: 8 }}>
            <EmptyState
              title="Rien à surveiller pour l'instant"
              description="Ajoutez un topic (Rust, LLM, WebGPU…) et Glint vous signalera ce qui bouge. Tout reste sur votre machine."
              action={<Button>Ajouter un topic</Button>}
            >
              <span className="pill pill-topic">Rust</span>
              <span className="pill pill-topic">Transformers</span>
              <span className="pill pill-topic">Algorithmique</span>
            </EmptyState>
          </div>
        </section>

        <section>
          <h2>Toast</h2>
          <div style={{ display: "flex", gap: 16 }}>
            <Button onClick={() => setShowToast(!showToast)}>
              Toggle Toast
            </Button>
            {showToast && (
              <Toast
                type="success"
                message="« Rust » ajouté. Première récolte en cours..."
                onDismiss={() => setShowToast(false)}
              />
            )}
          </div>
        </section>

        <section>
          <h2>Dialog</h2>
          <Button variant="danger" onClick={() => setShowDialog(true)}>
            Supprimer un topic
          </Button>
          <Dialog
            isOpen={showDialog}
            title="Supprimer « Rust » ?"
            description="Les 42 trends associées seront retirées de cette machine. Cette action est définitive."
            confirmLabel="Supprimer le topic"
            isDestructive={true}
            onConfirm={() => {
              setShowDialog(false);
              alert("Supprimé");
            }}
            onCancel={() => setShowDialog(false)}
          />
        </section>
      </div>
    </AppShell>
  );
}
