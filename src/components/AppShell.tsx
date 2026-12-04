import type { ReactNode } from "react";
import Sidebar from "./Sidebar";
import type { Screen } from "./Sidebar";
import "./AppShell.css";

interface AppShellProps {
  active: Screen;
  onNavigate: (screen: Screen) => void;
  unReadCount: number;
  children: ReactNode;
}

export default function AppShell({
  active,
  onNavigate,
  unReadCount,
  children,
}: AppShellProps) {
  return (
    <div className="app-shell">
      <Sidebar
        active={active}
        onNavigate={onNavigate}
        unReadCount={unReadCount}
      />
      <main className="app-content">{children}</main>
    </div>
  );
}
