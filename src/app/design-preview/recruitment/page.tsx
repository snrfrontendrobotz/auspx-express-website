import type { Metadata } from "next";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageIntro } from "@/components/layout/PageIntro";
import { RecruitmentPreview } from "@/features/careers/RecruitmentPreview";

export const metadata: Metadata = {
  title: "Recruitment Staff Preview | Auspx Express",
  robots: { index: false, follow: false },
};

export default function RecruitmentPreviewPage() {
  return (
    <PublicShell>
      <PageIntro label="Staff design preview" title="Recruitment workspace" back={{ href: "/design-preview", label: "Design preview" }}>
        Review the proposed staff interface using sample vacancies and applicants.
      </PageIntro>
      <RecruitmentPreview />
    </PublicShell>
  );
}
