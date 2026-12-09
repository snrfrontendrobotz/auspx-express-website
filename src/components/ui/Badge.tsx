import type { ReactNode } from "react";

export type BadgeVariant = "neutral" | "navy" | "blue" | "magenta";

interface BadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
  className?: string;
}

export function Badge({
  variant = "neutral",
  children,
  className = "",
}: BadgeProps) {
  return (
    <span className={`ae-badge ae-badge-${variant} ${className}`.trim()}>
      {children}
    </span>
  );
}
