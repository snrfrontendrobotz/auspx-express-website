import type { Metadata } from "next";
import Link from "next/link";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageIntro } from "@/components/layout/PageIntro";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { portals } from "@/lib/portals";

export const metadata: Metadata = {
  title: "Corporate Access Centre | Auspx Express",
  description: "Find Auspx Express recruitment, support and corporate portals.",
};

export default function PortalsPage() {
  return (
    <PublicShell>
      <PageIntro label="Portal access" title="Corporate Access Centre">
        Find the right service for applications, support and corporate workspaces.
      </PageIntro>
      <div className="ae-panel-grid">
        {portals.map(({ slug, title, audience, copy, preview, icon }) => (
          <Card key={slug}>
            <div className="ae-card-heading">
              <span className="ae-icon-tile"><Icon name={icon} /></span>
              <Badge variant={preview ? "blue" : "neutral"}>{preview ? "Preview" : "Coming soon"}</Badge>
            </div>
            <CardTitle>{title}</CardTitle>
            <CardDescription>{copy}</CardDescription>
            <small className="ae-quiet">{audience}</small>
            <Link className="ae-text-link" href={preview ?? "/portals/" + slug} aria-label={"Explore " + title}>
              {preview ? "Open preview" : "View details"} <Icon name="arrow" />
            </Link>
          </Card>
        ))}
      </div>
    </PublicShell>
  );
}
