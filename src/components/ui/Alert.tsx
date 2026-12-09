import type { ReactNode } from "react";

export type AlertVariant = "info" | "success" | "warning" | "error";

interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  children: ReactNode;
  className?: string;
}

export function Alert({
  variant = "info",
  title,
  children,
  className = "",
}: AlertProps) {
  const role = variant === "error" || variant === "warning" ? "alert" : "status";

  return (
    <div
      role={role}
      className={`ae-alert ae-alert-${variant} ${className}`.trim()}
    >
      {title && <p className="ae-alert-title">{title}</p>}
      <div>{children}</div>
    </div>
  );
}
