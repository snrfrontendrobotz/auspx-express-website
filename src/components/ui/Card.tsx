import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return <div className={`ae-card ${className}`.trim()}>{children}</div>;
}

export function CardTitle({ children }: { children: ReactNode }) {
  return <h3 className="ae-card-title">{children}</h3>;
}

export function CardDescription({ children }: { children: ReactNode }) {
  return <p className="ae-card-description">{children}</p>;
}
