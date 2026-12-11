import type { Metadata } from "next";
import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageIntro } from "@/components/layout/PageIntro";
import { Badge } from "@/components/ui/Badge";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { vacancies } from "@/db/schema";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Careers | Auspx Express",
  description: "Explore careers and apply for open positions at Auspx Express.",
};

export default async function CareersPage() {
  const databaseConfigured = Boolean(process.env.DATABASE_URL);
  let openRoles: (typeof vacancies.$inferSelect)[] = [];
  let vacancyLoadError = false;

  if (databaseConfigured) {
    try {
      openRoles = await (await import("@/db")).db
        .select()
        .from(vacancies)
        .where(eq(vacancies.published, true))
        .orderBy(desc(vacancies.createdAt));
    } catch (error) {
      console.error("Failed to load careers vacancies", error);
      vacancyLoadError = true;
    }
  }

  return (
    <PublicShell>
      <PageIntro label="Work with us" title="Careers at Auspx Express">
        Explore opportunities in business administration, workforce support and corporate operations.
      </PageIntro>
      <div className="ae-stack">
        {openRoles.length === 0 ? (
          <Card>
            <span className="ae-icon-tile"><Icon name="case" /></span>
            <CardTitle>Open positions</CardTitle>
            <CardDescription>
              {databaseConfigured
                ? vacancyLoadError
                  ? "Vacancy listings are temporarily unavailable. You can still submit a general application below."
                  : "There are no published vacancies at the moment. You can still submit a general application below."
                : "Vacancy listings are unavailable because the careers database has not been configured. You can still submit a general application below."}
            </CardDescription>
          </Card>
        ) : (
          <div className="ae-stack">
            {openRoles.map((role) => (
              <Card key={role.id}>
                <div className="ae-card-heading">
                  <CardTitle>{role.title}</CardTitle>
                  <Badge variant="blue">{role.workType}</Badge>
                </div>
                <CardDescription>
                  {role.department} &middot; {role.location}
                </CardDescription>
                <CardDescription>{role.description}</CardDescription>
                <div>
                  <Link href="/careers/apply" className="ae-text-link">
                    Apply for this role <Icon name="arrow" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}
        <div className="ae-two-up">
          <Card>
            <CardTitle>General application</CardTitle>
            <CardDescription>
              Submit your details and area of interest for current or upcoming roles.
            </CardDescription>
            <Link href="/careers/apply" className="ae-text-link">
              Start application <Icon name="arrow" />
            </Link>
          </Card>
          <Card>
            <CardTitle>Applicant dashboard</CardTitle>
            <CardDescription>
              Track your submitted applications, status updates and next steps.
            </CardDescription>
            <Link href="/careers/applicant" className="ae-text-link">
              Open applicant dashboard <Icon name="arrow" />
            </Link>
          </Card>
        </div>
      </div>
    </PublicShell>
  );
}
