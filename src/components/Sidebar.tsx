import { TrendingUp, Tags, Settings } from "lucide-react";
import GlintMark from "./GlintMark";
import "./Sidebar.css";

export type Screen = "trends" | "topics" | "settings";

interface SidebarProps {
  active: Screen;
  onNavigate: (screen: Screen) => void;
  unReadCount: number;
}

interface NavItem {
  id: Screen;
  label: string;
  icon: React.ComponentType<{ size?: number }>;
}

const TOP_ITEMS: NavItem[] = [
  { id: "trends", label: "Trends", icon: TrendingUp },
  { id: "topics", label: "Topics", icon: Tags },
];

const BOTTOM_ITEMS: NavItem[] = [
  { id: "settings", label: "Réglages", icon: Settings },
];

export default function Sidebar({
  active,
  onNavigate,
  unReadCount,
}: SidebarProps) {
  function renderItem(item: NavItem) {
    const Icon = item.icon;
    const isActive = active === item.id;
    const classes = ["sidebar-item", isActive ? "sidebar-item-active" : ""]
      .filter(Boolean)
      .join(" ");

    return (
      <button
        key={item.id}
        type="button"
        className={classes}
        onClick={() => onNavigate(item.id)}
        aria-current={isActive ? "page" : undefined}
      >
        <Icon size={16} />
        <span className="sidebar-label">{item.label}</span>
        {item.id === "trends" && unReadCount > 0 && (
          <span
            className="sidebar-count"
            aria-label={`${unReadCount} non lues`}
          >
            {unReadCount}
          </span>
        )}
      </button>
    );
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <GlintMark state={unReadCount > 0 ? "new" : "idle"} size={28} />
        <span className="sidebar-wordmark">glint</span>
      </div>

      <nav className="sidebar-nav">{TOP_ITEMS.map(renderItem)}</nav>

      <div className="sidebar-bottom">{BOTTOM_ITEMS.map(renderItem)}</div>
    </aside>
  );
}
