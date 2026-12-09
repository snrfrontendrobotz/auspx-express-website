import type { Metadata } from "next";
import Link from "next/link";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageIntro } from "@/components/layout/PageIntro";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = { title: "About Us | Auspx Express" };

export default function AboutPage() {
  return (
    <PublicShell>
      <PageIntro label="Our company" title="About Auspx Express">
        Auspx Express Limited provides business-management, corporate and operational support to organisations and enterprises.
      </PageIntro>
      <div className="ae-two-up">
        <Card>
          <span className="ae-icon-tile"><Icon name="layers" /></span>
          <CardTitle>How we work</CardTitle>
          <CardDescription>We help teams define responsibilities, organise records and report progress so day-to-day work is easier to manage.</CardDescription>
          <Link href="/services" className="ae-text-link">Explore our services <Icon name="arrow" /></Link>
        </Card>
        <Card>
          <span className="ae-icon-tile"><Icon name="people" /></span>
          <CardTitle>Leadership and accountability</CardTitle>
          <CardDescription>Our administration coordinates internal operations and supports the follow-through needed to keep work on track.</CardDescription>
          <Link href="/leadership" className="ae-text-link">Meet our team <Icon name="arrow" /></Link>
        </Card>
      </div>
    </PublicShell>
  );
}
