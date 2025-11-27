// Card Component
import { type ReactNode, type HTMLAttributes } from "react";

type CardVariant = "default" | "flat" | "bordered" | "elevated";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  hoverable?: boolean;
  children: ReactNode;
}

export function Card({
  variant = "default",
  hoverable = true,
  children,
  className = "",
  ...props
}: CardProps) {
  const classes = [
    "card",
    variant !== "default" && `card--${variant}`,
    !hoverable && "card--flat",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
}

// Card subcomponents
interface CardSubProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function CardHeader({ children, className = "", ...props }: CardSubProps) {
  return (
    <div className={`card__header ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardBody({ children, className = "", ...props }: CardSubProps) {
  return (
    <div className={`card__body ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({ children, className = "", ...props }: CardSubProps) {
  return (
    <div className={`card__footer ${className}`} {...props}>
      {children}
    </div>
  );
}

interface CardImageProps extends HTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  size?: "sm" | "md" | "lg";
}

export function CardImage({ src, alt, size = "md", className = "", ...props }: CardImageProps) {
  const sizeClass = size !== "md" ? `card__image--${size}` : "";
  return (
    <img
      src={src}
      alt={alt}
      className={`card__image ${sizeClass} ${className}`}
      {...props}
    />
  );
}

interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

export function CardTitle({ children, as: Tag = "h3", className = "", ...props }: CardTitleProps) {
  return (
    <Tag className={`card__title ${className}`} {...props}>
      {children}
    </Tag>
  );
}

export function CardSubtitle({ children, className = "", ...props }: CardSubProps) {
  return (
    <p className={`card__subtitle ${className}`} {...props}>
      {children}
    </p>
  );
}

export default Card;

