import Link from "next/link";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageIntro } from "@/components/layout/PageIntro";
import { Icon } from "@/components/ui/Icon";

export default function NotFound() {
  return (
    <PublicShell>
      <PageIntro title="Page not found">
        The address may have changed. Use the main menu to find what you need.
      </PageIntro>
      <Link href="/" className="ae-btn ae-btn-primary ae-btn-lg"><Icon name="back" /> Back to home</Link>
    </PublicShell>
  );
}
