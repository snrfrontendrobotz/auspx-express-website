import type { Metadata } from "next";
import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Button } from "@/components/ui/Button";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Alert } from "@/components/ui/Alert";
import {
  FormField,
  Input,
  Select,
  Textarea,
} from "@/components/ui/FormControls";

export const metadata: Metadata = { title: "Design Preview | Auspx Express", robots: { index: false } };

const SAMPLE_NAV = [
  { label: "Sample Link 1", href: "#tokens" },
  { label: "Sample Link 2", href: "#components" },
  { label: "Sample Link 3", href: "#forms" },
];

const TOKEN_SWATCHES = [
  { name: "Navy", varName: "--color-brand-navy" },
  { name: "Blue", varName: "--color-brand-blue" },
  { name: "Magenta", varName: "--color-brand-magenta" },
  { name: "Surface Subtle", varName: "--color-surface-subtle" },
  { name: "Text Primary", varName: "--color-text-primary" },
  { name: "Border Default", varName: "--color-border-default" },
];

export default function DesignPreviewPage() {
  return (
    <>
      <SiteHeader navItems={SAMPLE_NAV} />
      <main id="main-content" tabIndex={-1} style={{ paddingBlock: "var(--space-8)" }}>
        <PageContainer>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-8)" }}>
            <section aria-labelledby="preview-heading">
              <Link href="/design-preview/recruitment" className="ae-text-link">Recruitment workspace preview</Link>
              <h1
                id="preview-heading"
                style={{
                  fontSize: "var(--text-3xl)",
                  marginBlock: "var(--space-2)",
                  color: "var(--color-brand-navy)",
                }}
              >
                Design System Preview
              </h1>
              <p style={{ color: "var(--color-text-secondary)", margin: 0 }}>
                Sample layout demonstrating brand design tokens and reusable
                UI components at desktop and mobile widths.
              </p>
            </section>

            <section id="tokens" aria-labelledby="tokens-heading">
              <h2
                id="tokens-heading"
                style={{
                  fontSize: "var(--text-xl)",
                  marginBottom: "var(--space-4)",
                }}
              >
                Color Tokens
              </h2>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(12rem, 1fr))",
                  gap: "var(--space-4)",
                }}
              >
                {TOKEN_SWATCHES.map((swatch) => (
                  <Card key={swatch.varName}>
                    <div
                      style={{
                        height: "3rem",
                        borderRadius: "var(--radius-sm)",
                        backgroundColor: `var(${swatch.varName})`,
                        border: "1px solid var(--color-border-default)",
                      }}
                    />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: "var(--text-sm)" }}>
                        {swatch.name}
                      </div>
                      <code style={{ fontSize: "var(--text-xs)", color: "var(--color-text-muted)" }}>
                        {swatch.varName}
                      </code>
                    </div>
                  </Card>
                ))}
              </div>
            </section>

            <section id="components" aria-labelledby="components-heading">
              <h2
                id="components-heading"
                style={{
                  fontSize: "var(--text-xl)",
                  marginBottom: "var(--space-4)",
                }}
              >
                Buttons, Badges &amp; Alerts
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
                <Card>
                  <CardTitle>Buttons</CardTitle>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-3)" }}>
                    <Button variant="primary">Primary</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="primary" size="sm">
                      Small
                    </Button>
                    <Button variant="primary" size="lg">
                      Large
                    </Button>
                    <Button variant="primary" disabled>
                      Disabled
                    </Button>
                  </div>
                </Card>

                <Card>
                  <CardTitle>Badges</CardTitle>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}>
                    <Badge variant="neutral">Neutral</Badge>
                    <Badge variant="navy">Navy</Badge>
                    <Badge variant="blue">Blue</Badge>
                    <Badge variant="magenta">Magenta</Badge>
                  </div>
                </Card>

                <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
                  <Alert variant="info" title="Information">
                    Sample informational alert message.
                  </Alert>
                  <Alert variant="success" title="Success">
                    Sample success alert message.
                  </Alert>
                  <Alert variant="warning" title="Warning">
                    Sample warning alert message.
                  </Alert>
                  <Alert variant="error" title="Error">
                    Sample error alert message.
                  </Alert>
                </div>
              </div>
            </section>

            <section id="forms" aria-labelledby="forms-heading">
              <h2
                id="forms-heading"
                style={{
                  fontSize: "var(--text-xl)",
                  marginBottom: "var(--space-4)",
                }}
              >
                Form Controls
              </h2>
              <Card>
                <CardTitle>Sample Form</CardTitle>
                <CardDescription>
                  Accessible labels, hints, and error states.
                </CardDescription>
                <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
                  <FormField
                    id="sample-name"
                    label="Full Name"
                    hint="Enter your full name."
                  >
                    <Input id="sample-name" placeholder="Jane Doe" />
                  </FormField>

                  <FormField
                    id="sample-select"
                    label="Category"
                  >
                    <Select id="sample-select" defaultValue="option-1">
                      <option value="option-1">Sample Option 1</option>
                      <option value="option-2">Sample Option 2</option>
                    </Select>
                  </FormField>

                  <FormField
                    id="sample-notes"
                    label="Notes"
                    error="Sample validation error message."
                  >
                    <Textarea
                      id="sample-notes"
                      rows={3}
                      hasError
                      placeholder="Enter sample text..."
                    />
                  </FormField>
                </div>
              </Card>
            </section>
          </div>
        </PageContainer>
      </main>
      <SiteFooter />
    </>
  );
}
