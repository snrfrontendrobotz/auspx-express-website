import type { Metadata } from "next";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageIntro } from "@/components/layout/PageIntro";
import { AdminDashboard } from "@/features/admin/AdminDashboard";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin | Auspx Express",
  robots: { index: false },
};

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();

  return (
    <PublicShell>
      <PageIntro label="Administration" title="Recruitment &amp; Listings Admin">
        Publish job listings and review incoming applications.
      </PageIntro>
      <AdminDashboard initialAuthenticated={authenticated} />
    </PublicShell>
  );
}
