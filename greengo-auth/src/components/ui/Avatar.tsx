// Avatar Component
import { type HTMLAttributes, type ImgHTMLAttributes } from "react";

type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";

interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  name?: string;
  size?: AvatarSize;
}

// Get initials from name
function getInitials(name: string): string {
  const words = name.trim().split(" ");
  if (words.length >= 2) {
    return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

// Generate color from name
function getColorFromName(name: string): string {
  const colors = [
    "var(--color-primary-500)",
    "var(--color-secondary-500)",
    "var(--color-accent-500)",
    "#8b5cf6", // Purple
    "#ec4899", // Pink
    "#f97316", // Orange
  ];
  
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  return colors[Math.abs(hash) % colors.length];
}

export function Avatar({
  src,
  alt = "",
  name = "",
  size = "md",
  className = "",
  ...props
}: AvatarProps) {
  const sizeClass = size !== "md" ? `avatar--${size}` : "";
  const initials = name ? getInitials(name) : "?";
  const bgColor = name ? getColorFromName(name) : "var(--color-neutral-400)";

  return (
    <div
      className={`avatar ${sizeClass} ${className}`}
      style={{ backgroundColor: !src ? bgColor : undefined }}
      {...props}
    >
      {src ? (
        <img src={src} alt={alt || name} />
      ) : (
        initials
      )}
    </div>
  );
}

// Avatar Group
interface AvatarGroupProps {
  max?: number;
  size?: AvatarSize;
  children: React.ReactElement<AvatarProps>[];
}

export function AvatarGroup({ max = 4, size = "md", children }: AvatarGroupProps) {
  const avatars = children.slice(0, max);
  const remaining = children.length - max;

  return (
    <div style={{ display: "flex", marginLeft: "-8px" }}>
      {avatars.map((avatar, index) => (
        <div
          key={index}
          style={{
            marginLeft: "-8px",
            border: "2px solid white",
            borderRadius: "var(--radius-full)",
            zIndex: avatars.length - index,
          }}
        >
          {avatar}
        </div>
      ))}
      {remaining > 0 && (
        <div
          className={`avatar avatar--${size}`}
          style={{
            marginLeft: "-8px",
            backgroundColor: "var(--color-neutral-200)",
            color: "var(--color-neutral-600)",
            border: "2px solid white",
            fontSize: "var(--text-xs)",
            fontWeight: "var(--font-semibold)",
          }}
        >
          +{remaining}
        </div>
      )}
    </div>
  );
}

export default Avatar;

