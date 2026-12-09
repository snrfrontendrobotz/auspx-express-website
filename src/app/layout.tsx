import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://auspxexpress.com"),
  title: "Auspx Express | Business Management & Corporate Services",
  description: "Auspx Express helps organisations manage people, strengthen operations and coordinate the work behind a growing business.",
  icons: { icon: "/brand/auspx-logo.webp" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-NG"><body>{children}</body></html>;
}
