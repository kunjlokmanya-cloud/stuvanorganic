import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.stuvanorganics.com"),
  title: {
    default: "STUVAN ORGANICS LLP | Agricultural Products & Solutions",
    template: "%s | STUVAN ORGANICS LLP",
  },
  description:
    "Explore agricultural products, practical farming information and business enquiries from STUVAN ORGANICS LLP.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.stuvanorganics.com",
    siteName: "STUVAN ORGANICS LLP",
    title: "STUVAN ORGANICS LLP | Agricultural Products & Solutions",
    description:
      "Explore agricultural products, practical farming information and business enquiries from STUVAN ORGANICS LLP.",
  },
  icons: {
    icon: "/stuvan-logo.png",
  },
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
