import { useEffect, useRef } from "react";
import type { KeyboardEvent, MouseEvent } from "react";
import Pill from "./Pill";
import "./TrendListItem.css";
import { WarningIcon } from "./icons";

export interface Trend {
  id: number;
  title: string;
  source: string;
  topic: string;
  score: number;
  publishedAt: string;
  isRead: boolean;
  sourceAvailable?: boolean;
}

interface TrendListItemProps {
  trend: Trend;
  selected?: boolean;
  onSelect: (id: number) => void;
  onOpenSource?: (id: number) => void;
  onMarkRead?: (id: number, read: boolean) => void;
  onNavigate?: (direction: "up" | "down") => void;
}

export default function TrendListItem({
  trend,
  selected = false,
  onSelect,
  onOpenSource,
  onMarkRead,
  onNavigate,
}: TrendListItemProps) {
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => {
    if (selected && ref.current) {
      ref.current.focus();
      ref.current.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, [selected]);

  // keyboard functions

  function handleKeyDown(event: KeyboardEvent<HTMLLIElement>) {
    if (event.key === "j" || event.key === "ArrowDown") {
      event.preventDefault();
      onNavigate?.("down");
    } else if (event.key === "k" || event.key === "ArrowUp") {
      event.preventDefault();
      onNavigate?.("up");
    } else if (event.key === "Enter") {
      event.preventDefault();
      onSelect(trend.id);
    } else if (event.key === "o") {
      event.preventDefault();
      onOpenSource?.(trend.id);
    } else if (event.key === "e") {
      event.preventDefault();
      onMarkRead?.(trend.id, true);
    } else if (event.key === "u") {
      event.preventDefault();
      onMarkRead?.(trend.id, false);
    }
  }

  function handleClick(event: MouseEvent<HTMLLIElement>) {
    if ((event.target as HTMLElement).closest(".pill")) return;
    onSelect(trend.id);
  }

  const classes = [
    "trend-item",
    trend.isRead ? "trend-item-read" : "trend-item-unread",
    selected ? "trend-item-selected" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <li
      ref={ref}
      className={classes}
      tabIndex={0}
      role="option"
      aria-selected={selected}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      <span className="trend-dot" aria-hidden="true" />

      <div className="trend-main">
        <div className="trend-title">{trend.title}</div>
        <div className="trend-meta">
          <Pill variant="source">{trend.source}</Pill>
          <Pill variant="topic">{trend.topic}</Pill>
          <span className="trend-date">{trend.publishedAt}</span>
        </div>
      </div>

      <div className="trend-right">
        {trend.sourceAvailable === false && (
          <span title="Source indisponible">
            <WarningIcon size={14} aria-label="Source indisponible" />
          </span>
        )}
      </div>
    </li>
  );
}
