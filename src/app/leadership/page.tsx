import type { Metadata } from "next";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageIntro } from "@/components/layout/PageIntro";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";

export const metadata: Metadata = { title: "Leadership | Auspx Express" };

const team = [
  { name: "Abideen Ayobami Yunus", role: "Administrator", initials: "AY" },
  { name: "Bukola Williams", role: "Executive Assistant", initials: "BW" },
];

export default function LeadershipPage() {
  return (
    <PublicShell>
      <PageIntro label="Our company" title="Leadership" back={{ href: "/about", label: "About Auspx Express" }}>
        Meet the team coordinating administration and supporting the day-to-day work of Auspx Express.
      </PageIntro>
      <div className="ae-two-up">
        {team.map(({ name, role, initials }) => (
          <Card key={name}>
            <span className="ae-icon-tile" aria-hidden="true">{initials}</span>
            <CardTitle>{name}</CardTitle>
            <CardDescription>{role}</CardDescription>
          </Card>
        ))}
      </div>
    </PublicShell>
  );
}
