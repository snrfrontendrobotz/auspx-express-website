import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

interface PageIntroProps {
  label?: string;
  title: string;
  children: ReactNode;
  back?: { href: string; label: string };
}

export function PageIntro({ label, title, children, back }: PageIntroProps) {
  return (
    <header className="ae-page-intro">
      {back && <Link className="ae-text-link" href={back.href}><Icon name="back" /> {back.label}</Link>}
      {label && <p className="ae-kicker">{label}</p>}
      <h1>{title}</h1>
      <p className="ae-intro-copy">{children}</p>
    </header>
  );
}
