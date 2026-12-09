import type { Metadata } from "next";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageIntro } from "@/components/layout/PageIntro";
import { Card } from "@/components/ui/Card";
import { SupportRequestForm } from "@/features/portals/SupportRequestForm";

export const metadata: Metadata = { title: "Support Request Preview | Auspx Express", robots: { index: false } };

export default function SupportRequestPage() {
  return (
    <PublicShell>
      <PageIntro label="Support preview" title="Request help" back={{ href: "/support", label: "Support centre" }}>
        Use sample details to see what happens when a support request is received.
      </PageIntro>
      <div className="ae-narrow"><Card><SupportRequestForm /></Card></div>
    </PublicShell>
  );
}
