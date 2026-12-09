import type { Metadata } from "next";
import Link from "next/link";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageIntro } from "@/components/layout/PageIntro";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { ContactForm } from "@/features/corporate/ContactForm";
import { contactEmail } from "@/lib/corporate";

export const metadata: Metadata = { title: "Contact | Auspx Express" };

export default function ContactPage() {
  return (
    <PublicShell>
      <PageIntro label="Get in touch" title="Contact Auspx Express">
        Talk to us about corporate services, business operations or enterprise support.
      </PageIntro>
      <div className="ae-contact-grid">
        <Card>
          <CardTitle>General enquiries</CardTitle>
          <CardDescription>Preview this form below or email the team directly.</CardDescription>
          <ContactForm />
        </Card>
        <div className="ae-stack">
          <Card>
            <span className="ae-icon-tile"><Icon name="mail" /></span>
            <CardTitle>Email our team</CardTitle>
            <a className="ae-text-link" href={"mailto:" + contactEmail}>{contactEmail} <Icon name="diagonal" /></a>
          </Card>
          <Card>
            <span className="ae-icon-tile"><Icon name="help" /></span>
            <CardTitle>Need website or portal help?</CardTitle>
            <Link className="ae-text-link" href="/support">Visit the support centre <Icon name="arrow" /></Link>
          </Card>
        </div>
      </div>
    </PublicShell>
  );
}
