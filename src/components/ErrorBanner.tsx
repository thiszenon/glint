import { TriangleAlert, X } from "lucide-react";
import Button from "./Button";
import "./ErrorBanner.css";

interface ErrorBannerProps {
  message: string;
  onRetry?: () => void;
  onDismiss?: () => void;
}

export default function ErrorBanner({
  message,
  onRetry,
  onDismiss,
}: ErrorBannerProps) {
  return (
    <div className="error-banner" role="status">
      <div className="error-banner-icon">
        <TriangleAlert size={16} aria-hidden="true" />
      </div>
      <div className="error-banner-message">{message}</div>

      <div className="error-banner-actions">
        {onRetry && (
          <Button variant="ghost" size="compact" onClick={onRetry}>
            Réessayer
          </Button>
        )}

        {onDismiss && (
          <Button
            type="button"
            className="error-banner-close"
            onClick={onDismiss}
            aria-label="Masquer l'erreur"
          >
            <X size={16} />
          </Button>
        )}
      </div>
    </div>
  );
}
