// Badge Component
import { type ReactNode, type HTMLAttributes } from "react";

type BadgeVariant = "primary" | "secondary" | "accent" | "success" | "warning" | "error" | "neutral";
type BadgeSize = "sm" | "md" | "lg";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  children: ReactNode;
}

export function Badge({
  variant = "primary",
  size = "md",
  children,
  className = "",
  ...props
}: BadgeProps) {
  const sizeClass = size !== "md" ? `badge--${size}` : "";
  
  return (
    <span className={`badge badge--${variant} ${sizeClass} ${className}`} {...props}>
      {children}
    </span>
  );
}

// Status Badge with dot indicator
interface StatusBadgeProps {
  status: "online" | "offline" | "busy" | "away";
  label?: string;
}

export function StatusBadge({ status, label }: StatusBadgeProps) {
  const colors = {
    online: "var(--color-success)",
    offline: "var(--color-neutral-400)",
    busy: "var(--color-error)",
    away: "var(--color-warning)",
  };

  const labels = {
    online: "Trực tuyến",
    offline: "Ngoại tuyến",
    busy: "Bận",
    away: "Vắng mặt",
  };

  return (
    <span className="badge badge--neutral" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
      <span
        style={{
          width: "8px",
          height: "8px",
          borderRadius: "50%",
          backgroundColor: colors[status],
        }}
      />
      {label || labels[status]}
    </span>
  );
}

export default Badge;

