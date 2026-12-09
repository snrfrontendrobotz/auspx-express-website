import type { Metadata } from "next";
import Link from "next/link";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageIntro } from "@/components/layout/PageIntro";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = { title: "News & Insights | Auspx Express" };

export default function NewsPage() {
  return (
    <PublicShell>
      <PageIntro label="From Auspx Express" title="News & insights">
        Company announcements and perspectives on managing people, operations and corporate services.
      </PageIntro>
      <div className="ae-narrow">
        <Card>
          <span className="ae-icon-tile"><Icon name="file" /></span>
          <CardTitle>Company updates</CardTitle>
          <CardDescription>New announcements and articles will appear here as they are published.</CardDescription>
          <Link href="/about" className="ae-text-link">Learn about Auspx Express <Icon name="arrow" /></Link>
        </Card>
      </div>
    </PublicShell>
  );
}
