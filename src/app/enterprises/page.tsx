import type { Metadata } from "next";
import Link from "next/link";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageIntro } from "@/components/layout/PageIntro";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = { title: "Enterprises | Auspx Express" };

export default function EnterprisesPage() {
  return (
    <PublicShell>
      <PageIntro label="Enterprise support" title="Enterprises">
        We support organisations and initiatives with operational planning, programme coordination and business administration.
      </PageIntro>
      <div className="ae-two-up">
        <Card>
          <span className="ae-icon-tile"><Icon name="globe" /></span>
          <CardTitle>Support for your organisation</CardTitle>
          <CardDescription>Explore how we can help coordinate operations, organise reporting and support growth programmes.</CardDescription>
          <Link href="/services#enterprise-support" className="ae-text-link">Explore enterprise services <Icon name="arrow" /></Link>
        </Card>
        <Card>
          <span className="ae-icon-tile"><Icon name="case" /></span>
          <CardTitle>Enterprise directory</CardTitle>
          <CardDescription>Enterprise profiles will appear here when published. For partnership enquiries, contact our team.</CardDescription>
          <Link href="/contact" className="ae-text-link">Contact Auspx Express <Icon name="arrow" /></Link>
        </Card>
      </div>
    </PublicShell>
  );
}
