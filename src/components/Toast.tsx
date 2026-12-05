//Notification in-app
import { useEffect } from "react";
import { Check, TriangleAlert, Info } from "lucide-react";
import GlintMark from "./GlintMark";
import type { ReactNode } from "react";
import "./Toast.css";

export type ToastType = "success" | "error" | "info" | "trend";

interface ToastProps {
  type: ToastType;
  message: string;
  action?: ReactNode;
  onDismiss: () => void;
  duration?: number;
}
export default function Toast({
  type,
  message,
  action,
  onDismiss,
  duration = 4000,
}: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, duration);
    return () => clearTimeout(timer);
  }, [onDismiss, duration]);

  function renderIcon() {
    switch (type) {
      case "success":
        return <Check size={16} className="toast-icon-success" />;
      case "error":
        return <TriangleAlert size={16} className="toast-icon-error" />;
      case "trend":
        return <GlintMark state="new" size={16} />;
      case "info":
      default:
        return <Info size={16} className="toast-icon-info" />;
    }
  }

  return (
    <div
      className="toast"
      role="status"
      onMouseEnter={() => {
        /* logic break */
      }}
    >
      <div className="toast-icon">{renderIcon()}</div>
      <div className="toast-message">{message}</div>
      {action && <div className="toast-action">{action}</div>}
    </div>
  );
}
