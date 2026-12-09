import Link from "next/link";
import { Brand } from "./Brand";
import { PageContainer } from "./PageContainer";
import { contactEmail } from "@/lib/corporate";

const groups = [
  { title: "Company", items: [["About us", "/about"], ["Services", "/services"], ["Enterprises", "/enterprises"], ["Leadership", "/leadership"], ["News & insights", "/news"]] },
  { title: "Access", items: [["Careers", "/careers"], ["Corporate portals", "/portals"], ["Support centre", "/support"], ["Contact us", "/contact"]] },
] as const;

export function SiteFooter() {
  return (
    <footer className="ae-footer">
      <PageContainer>
        <div className="ae-footer-grid">
          <div>
            <Brand />
            <p>Business management, corporate services and enterprise operations.</p>
            <a href={"mailto:" + contactEmail}>{contactEmail}</a>
          </div>
          {groups.map(({ title, items }) => (
            <nav key={title} aria-label={title}>
              <h2>{title}</h2>
              <ul>
                {items.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}
              </ul>
            </nav>
          ))}
        </div>
        <div className="ae-footer-bottom">
          <span>© Robotz Academy | 2026</span>
          <div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div>
        </div>
      </PageContainer>
    </footer>
  );
}
