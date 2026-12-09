import type { Metadata } from "next";
import Link from "next/link";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageIntro } from "@/components/layout/PageIntro";
import { Icon } from "@/components/ui/Icon";
import { services } from "@/lib/corporate";

export const metadata: Metadata = {
  title: "Services | Auspx Express",
  description: "Explore corporate management, recruitment, workforce and enterprise services.",
};

export default function ServicesPage() {
  return (
    <PublicShell>
      <PageIntro label="What we do" title="Corporate services">
        Find support for the people, processes and administrative work that keep your organisation running.
      </PageIntro>
      <div className="ae-stack">
        {services.map(({ id, title, description, icon, includes }) => (
          <section id={id} key={id} className="ae-card ae-service-detail" aria-labelledby={id + "-heading"}>
            <div>
              <span className="ae-icon-tile"><Icon name={icon} /></span>
              <h2 className="ae-panel-title" id={id + "-heading"}>{title}</h2>
              <p>{description}</p>
            </div>
            <ul>{includes.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
        ))}
        <div><Link href="/contact" className="ae-btn ae-btn-primary ae-btn-lg">Discuss your needs <Icon name="arrow" /></Link></div>
      </div>
    </PublicShell>
  );
}
