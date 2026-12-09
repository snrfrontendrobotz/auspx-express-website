import type { Metadata } from "next";
import Link from "next/link";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageIntro } from "@/components/layout/PageIntro";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Support Centre | Auspx Express",
  description: "Find help with Auspx Express careers, portal access and support requests.",
};

const questions = [
  { title: "Where can I find open roles?", answer: "Visit Careers to see published vacancies and explore the application process." },
  { title: "How do I access a corporate portal?", answer: "Open the Corporate Access Centre and choose a service. Each entry shows its availability and who it serves." },
  { title: "Can I track a live support request here?", answer: "This preview works with sample references. For a real enquiry, use the email address on the Contact page." },
];

export default function SupportPage() {
  return (
    <PublicShell>
      <PageIntro label="Help and guidance" title="Support centre">
        Find help with the website, corporate portals and recruitment.
      </PageIntro>
      <div className="ae-stack">
        <div className="ae-two-up">
          <Card>
            <span className="ae-icon-tile"><Icon name="help" /></span>
            <CardTitle>Request help</CardTitle>
            <CardDescription>Preview the support request form and see how an acknowledgement will look.</CardDescription>
            <Link href="/support/request" className="ae-text-link">Preview a request <Icon name="arrow" /></Link>
          </Card>
          <Card>
            <span className="ae-icon-tile"><Icon name="search" /></span>
            <CardTitle>Track a request</CardTitle>
            <CardDescription>Enter a sample reference to see how you can follow a support request.</CardDescription>
            <Link href="/support/track" className="ae-text-link">Try request tracking <Icon name="arrow" /></Link>
          </Card>
        </div>
        <section aria-labelledby="faq-heading">
          <h2 className="ae-panel-title" id="faq-heading">Frequently asked questions</h2>
          <div className="ae-faq">
            {questions.map(({ title, answer }) => (
              <details key={title}><summary>{title}<Icon name="down" /></summary><p>{answer}</p></details>
            ))}
          </div>
        </section>
        <div><Link className="ae-text-link" href="/contact">Contact Auspx Express <Icon name="arrow" /></Link></div>
      </div>
    </PublicShell>
  );
}
