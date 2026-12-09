import type { Metadata } from "next";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageIntro } from "@/components/layout/PageIntro";
import { Card, CardDescription } from "@/components/ui/Card";

export const metadata: Metadata = { title: "Terms of Use | Auspx Express" };

export default function TermsPage() {
  return (
    <PublicShell>
      <PageIntro label="Website preview" title="Terms of use">
        Browse the corporate pages and preview the recruitment and support experiences.
      </PageIntro>
      <div className="ae-narrow">
        <Card>
          <h2 className="ae-panel-title">Using the website preview</h2>
          <CardDescription>Application statuses and support references are examples for review. The full terms will be published before live portal services open.</CardDescription>
        </Card>
      </div>
    </PublicShell>
  );
}
