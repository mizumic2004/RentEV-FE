// Loading Components
import { type HTMLAttributes } from "react";

type SpinnerSize = "sm" | "md" | "lg" | "xl";

interface SpinnerProps extends HTMLAttributes<HTMLDivElement> {
  size?: SpinnerSize;
}

export function Spinner({ size = "md", className = "", ...props }: SpinnerProps) {
  const sizeClass = size !== "md" ? `spinner--${size}` : "";
  
  return (
    <div 
      className={`spinner ${sizeClass} ${className}`} 
      role="status" 
      aria-label="Đang tải..."
      {...props} 
    />
  );
}

// Full page loading
interface LoadingOverlayProps {
  message?: string;
}

export function LoadingOverlay({ message = "Đang tải..." }: LoadingOverlayProps) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(255, 255, 255, 0.9)",
        backdropFilter: "blur(4px)",
        zIndex: 9999,
      }}
    >
      <Spinner size="xl" />
      <p style={{ marginTop: "var(--space-4)", color: "var(--color-neutral-600)" }}>{message}</p>
    </div>
  );
}

// Skeleton loading
interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "text" | "title" | "circle" | "rect";
  width?: string | number;
  height?: string | number;
}

export function Skeleton({
  variant = "text",
  width,
  height,
  className = "",
  style,
  ...props
}: SkeletonProps) {
  const variantClass = variant !== "text" ? `skeleton--${variant}` : "";
  
  return (
    <div
      className={`skeleton skeleton--text ${variantClass} ${className}`}
      style={{
        width: width,
        height: height,
        ...style,
      }}
      {...props}
    />
  );
}

// Skeleton Card
export function SkeletonCard() {
  return (
    <div className="card card--flat" style={{ padding: "var(--space-4)" }}>
      <Skeleton variant="rect" height={200} style={{ marginBottom: "var(--space-4)" }} />
      <Skeleton variant="title" style={{ marginBottom: "var(--space-2)" }} />
      <Skeleton width="60%" style={{ marginBottom: "var(--space-2)" }} />
      <Skeleton width="40%" />
    </div>
  );
}

export default Spinner;

