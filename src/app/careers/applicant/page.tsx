import type { Metadata } from "next";
import Link from "next/link";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageIntro } from "@/components/layout/PageIntro";
import { Badge } from "@/components/ui/Badge";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = { title: "Applicant Dashboard Preview | Auspx Express", robots: { index: false } };

export default function ApplicantPage() {
  return (
    <PublicShell>
      <PageIntro label="Careers preview" title="Applicant dashboard" back={{ href: "/careers", label: "Careers" }}>
        Sample application, documents and updates in one place.
      </PageIntro>
      <div className="ae-stack">
        <Card>
          <CardTitle>My applications</CardTitle>
          <div className="ae-card-heading">
            <strong>General application</strong>
            <Badge variant="blue">Under review</Badge>
          </div>
          <CardDescription>Auspx Express Limited · Sample reference APP-DEMO-01</CardDescription>
          <CardDescription>Your example application is being assessed. Check here for an update or a request for more information.</CardDescription>
        </Card>
        <div className="ae-two-up">
          <Card><CardTitle>Documents</CardTitle><CardDescription>Sample CV.pdf · Example only</CardDescription></Card>
          <Card><CardTitle>Interviews &amp; messages</CardTitle><CardDescription>No interview has been scheduled for this sample application.</CardDescription></Card>
        </div>
        <div><Link href="/support" className="ae-text-link">Get help with applications <Icon name="arrow" /></Link></div>
      </div>
    </PublicShell>
  );
}
