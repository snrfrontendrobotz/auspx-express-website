import Image from "next/image";
import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { PublicShell } from "@/components/layout/PublicShell";
import { Icon, type IconName } from "@/components/ui/Icon";
import { ServicesFlightPath } from "@/features/corporate/ServicesFlightPath";
import { services } from "@/lib/corporate";

const access: Array<{ title: string; copy: string; href: string; icon: IconName }> = [
  { title: "Careers", copy: "Explore opportunities", href: "/careers", icon: "case" },
  { title: "Corporate portals", copy: "Find the right workspace", href: "/portals", icon: "grid" },
  { title: "Support centre", copy: "Find help and guidance", href: "/support", icon: "help" },
];

const principles = [
  { title: "Clear responsibilities", copy: "Define who owns the work and who makes the decisions." },
  { title: "Consistent processes", copy: "Document how work gets done so teams can follow it and improve it." },
  { title: "Visible progress", copy: "Use clear reporting and follow-up to keep priorities on track." },
];

export default function HomePage() {
  return (
    <PublicShell wide>
      <section className="ae-home-hero" aria-labelledby="home-heading">
        <div className="ae-hero-media">
          <Image src="/images/boardroom.webp" alt="" fill preload sizes="(max-width: 760px) 100vw, 58vw" />
        </div>
        <PageContainer className="ae-hero-inner">
          <div className="ae-hero-copy">
            <p className="ae-kicker">Business management &amp; corporate services</p>
            <h1 id="home-heading">Better structure.<br /><span>Stronger business.</span></h1>
            <p className="ae-hero-description">
              Auspx Express helps organisations manage their people, improve
              everyday operations and coordinate the work that supports growth.
            </p>
            <div className="ae-actions">
              <Link href="/services" className="ae-btn ae-btn-lg ae-btn-pink">Explore our services <Icon name="arrow" /></Link>
              <Link href="/careers" className="ae-btn ae-btn-lg ae-btn-on-dark">View careers <Icon name="diagonal" /></Link>
            </div>
          </div>
        </PageContainer>
      </section>

      <div className="ae-access-bar">
        <PageContainer>
          <nav className="ae-access-links" aria-label="Quick access">
            {access.map(({ title, copy, href, icon }) => (
              <Link key={href} href={href} className="ae-access-link">
                <span className="ae-icon-tile"><Icon name={icon} /></span>
                <span><strong>{title}</strong><small>{copy}</small></span>
                <Icon name="diagonal" className="ae-access-arrow" />
              </Link>
            ))}
          </nav>
        </PageContainer>
      </div>

      <section className="ae-section ae-muted-section ae-services-section" aria-labelledby="services-heading">
        <ServicesFlightPath />
        <PageContainer className="ae-services-content">
          <div className="ae-section-heading">
            <div>
              <p className="ae-kicker">What we do</p>
              <h2 id="services-heading">Support for the work<br className="ae-desktop-break" /> behind your business.</h2>
            </div>
            <div>
              <p>We help organisations bring clarity to administration, people management and daily operations.</p>
              <Link className="ae-text-link" href="/services">See all services <Icon name="arrow" /></Link>
            </div>
          </div>
          <div className="ae-service-cards">
            {services.slice(0, 3).map(({ id, title, description, icon }) => (
              <Link key={id} href={"/services#" + id} className="ae-service-card">
                <span className="ae-icon-tile"><Icon name={icon} /></span>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="ae-service-arrow"><Icon name="diagonal" /></span>
              </Link>
            ))}
          </div>
        </PageContainer>
      </section>

      <section className="ae-section" aria-labelledby="why-heading">
        <PageContainer className="ae-why-grid">
          <div>
            <p className="ae-kicker">How we work</p>
            <h2 id="why-heading">Good operations start with clear ownership.</h2>
            <p>From corporate administration to enterprise coordination, we help teams put practical structures around their work.</p>
            <Link href="/about" className="ae-text-link">About Auspx Express <Icon name="arrow" /></Link>
          </div>
          <ul className="ae-principles">
            {principles.map(({ title, copy }) => (
              <li key={title}><span className="ae-icon-tile"><Icon name="check" /></span><div><h3>{title}</h3><p>{copy}</p></div></li>
            ))}
          </ul>
        </PageContainer>
      </section>

      <section className="ae-home-directory" aria-label="Enterprises and insights">
        <PageContainer className="ae-two-up">
          <Link href="/enterprises" className="ae-directory-link">
            <Icon name="globe" /><div><h2>Enterprise support</h2><p>See how we support organisations and their initiatives.</p></div><Icon name="diagonal" />
          </Link>
          <Link href="/news" className="ae-directory-link">
            <Icon name="file" /><div><h2>News &amp; insights</h2><p>Company announcements and perspectives on business operations.</p></div><Icon name="diagonal" />
          </Link>
        </PageContainer>
      </section>

      <section className="ae-section ae-contact-band" aria-labelledby="contact-heading">
        <PageContainer className="ae-band-inner">
          <div><p className="ae-kicker">Contact Auspx Express</p><h2 id="contact-heading">Tell us what your business needs.</h2></div>
          <Link className="ae-btn ae-btn-lg ae-btn-pink" href="/contact">Get in touch <Icon name="arrow" /></Link>
        </PageContainer>
      </section>
    </PublicShell>
  );
}
