import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageIntro } from "@/components/layout/PageIntro";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { portals } from "@/lib/portals";

type Props = { params: Promise<{ portal: string }> };

export function generateStaticParams() {
  return portals.filter(({ preview }) => !preview).map(({ slug }) => ({ portal: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { portal } = await params;
  const entry = portals.find(({ slug }) => slug === portal);
  return { title: entry ? entry.title + " | Auspx Express" : "Corporate Access Centre | Auspx Express" };
}

export default async function ComingSoonPage({ params }: Props) {
  const { portal } = await params;
  const entry = portals.find(({ slug, preview }) => slug === portal && !preview);
  if (!entry) notFound();

  return (
    <PublicShell>
      <PageIntro label="Coming soon" title={entry.title} back={{ href: "/portals", label: "Corporate Access Centre" }}>
        {entry.copy}
      </PageIntro>
      <div className="ae-narrow">
        <Card>
          <span className="ae-icon-tile"><Icon name={entry.icon} /></span>
          <CardTitle>In development</CardTitle>
          <CardDescription>Planned for {entry.audience.toLocaleLowerCase("en-NG")}. Check the Corporate Access Centre for updates.</CardDescription>
          <Link href="/support" className="ae-text-link">Get help with portal access <Icon name="arrow" /></Link>
        </Card>
      </div>
    </PublicShell>
  );
}
