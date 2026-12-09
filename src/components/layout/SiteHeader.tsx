"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Brand } from "./Brand";
import { PageContainer } from "./PageContainer";

export interface NavItem {
  label: string;
  href: string;
}

export function SiteHeader({ navItems }: { navItems: NavItem[] }) {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const mobileOpen = openPath === pathname;

  function current(href: string) {
    if (href === "/") return pathname === href;
    return pathname === href || pathname.startsWith(href + "/");
  }

  return (
    <header className="ae-header" onKeyDown={(event) => {
      if (event.key === "Escape" && mobileOpen) {
        setOpenPath(null);
        toggle.current?.focus();
      }
    }}>
      <a className="ae-skip" href="#main-content">Skip to content</a>
      <PageContainer className="ae-header-inner">
        <Brand />
        <nav className="ae-nav-desktop" aria-label="Primary navigation">
          <ul className="ae-nav-list">
            {navItems.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="ae-nav-link" aria-current={current(href) ? "page" : undefined}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/admin" className="ae-btn ae-btn-outline ae-btn-md ae-portal-link"
            aria-current={current("/admin") ? "page" : undefined}>
            Portal access <Icon name="diagonal" width={15} height={15} />
          </Link>
        </nav>
        <button ref={toggle} type="button" className="ae-nav-toggle" aria-expanded={mobileOpen}
          aria-controls="mobile-primary-nav" aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setOpenPath(mobileOpen ? null : pathname)}>
          <Icon name={mobileOpen ? "close" : "menu"} />
        </button>
      </PageContainer>
      <nav id="mobile-primary-nav" className="ae-nav-mobile" hidden={!mobileOpen} aria-label="Mobile navigation">
        <PageContainer>
          <ul className="ae-nav-mobile-list">
            {[...navItems, { href: "/admin", label: "Portal access" }].map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="ae-nav-mobile-link" aria-current={current(href) ? "page" : undefined}
                  onClick={() => setOpenPath(null)}>{label}</Link>
              </li>
            ))}
          </ul>
        </PageContainer>
      </nav>
    </header>
  );
}
