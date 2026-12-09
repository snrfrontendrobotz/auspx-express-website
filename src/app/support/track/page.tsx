import type { Metadata } from "next";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageIntro } from "@/components/layout/PageIntro";
import { Card } from "@/components/ui/Card";
import { SupportTrackLookup } from "@/features/portals/SupportTrackLookup";

export const metadata: Metadata = { title: "Track a Sample Request | Auspx Express", robots: { index: false } };

export default function SupportTrackPage() {
  return (
    <PublicShell>
      <PageIntro label="Support preview" title="Track a request" back={{ href: "/support", label: "Support centre" }}>
        Try a sample reference to preview the status of a support request.
      </PageIntro>
      <div className="ae-narrow"><Card><SupportTrackLookup /></Card></div>
    </PublicShell>
  );
}
