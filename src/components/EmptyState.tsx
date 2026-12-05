import type { ReactNode } from "react";
import GlintMark from "./GlintMark";
import "./EmptyState.css";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
  children?: ReactNode;
}

export default function EmptyState({
  title,
  description,
  action,
  children,
}: EmptyStateProps) {
  return (
    <div className="empty-state">
      <div className="empty-state-visual">
        <GlintMark state="idle" size={48} />
      </div>
      <h2 className="empty-state-title">{title}</h2>
      <p className="empty-state-description">{description}</p>
      {action && <div className="empty-state-action">{action}</div>}
      {children && <div className="empty-state-extra">{children}</div>}
    </div>
  );
}
