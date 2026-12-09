import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { PageContainer } from "./PageContainer";
import { PRIMARY_NAV_ITEMS } from "@/lib/navigation";

export function PublicShell({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return (
    <>
      <SiteHeader navItems={PRIMARY_NAV_ITEMS} />
      <main id="main-content" tabIndex={-1} className={wide ? undefined : "ae-content"}>
        {wide ? children : <PageContainer>{children}</PageContainer>}
      </main>
      <SiteFooter />
    </>
  );
}
