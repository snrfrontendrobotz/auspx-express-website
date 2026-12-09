import type { Metadata } from "next";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageIntro } from "@/components/layout/PageIntro";
import { Card, CardDescription } from "@/components/ui/Card";

export const metadata: Metadata = { title: "Privacy Information | Auspx Express" };

export default function PrivacyPage() {
  return (
    <PublicShell>
      <PageIntro label="Website preview" title="Privacy information">
        The contact, recruitment and support previews demonstrate what users will see when those services launch.
      </PageIntro>
      <div className="ae-narrow">
        <Card>
          <h2 className="ae-panel-title">Using the preview forms</h2>
          <CardDescription>Use sample details. The preview does not send form entries to Auspx Express. The application preview uses a sample CV.</CardDescription>
          <CardDescription>The full privacy notice will be published before live application and support services open.</CardDescription>
        </Card>
      </div>
    </PublicShell>
  );
}
