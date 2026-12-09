import type { Metadata } from "next";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageIntro } from "@/components/layout/PageIntro";
import { Card } from "@/components/ui/Card";
import { ApplicationPreview } from "@/features/careers/ApplicationPreview";

export const metadata: Metadata = { title: "General Application Preview | Auspx Express", robots: { index: false } };

export default function GeneralApplicationPage() {
  return (
    <PublicShell>
      <PageIntro label="Careers preview" title="General application" back={{ href: "/careers", label: "Careers" }}>
        Walk through the application with a sample profile. Live applications will open when the recruitment portal launches.
      </PageIntro>
      <div className="ae-narrow"><Card><ApplicationPreview /></Card></div>
    </PublicShell>
  );
}
