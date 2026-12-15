import type { Metadata, Viewport } from "next";
import Link from "next/link";
import localFont from "next/font/local";
import { Header } from "@/components/header";
import { Wordmark } from "@/components/wordmark";
import { contactLinks, indexable, site } from "@/config/site";
import "./globals.css";

const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
});

const manrope = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  variable: "--font-manrope",
  weight: "200 800",
});

const title = `${site.name} — Premium Pre-Owned Cars`;

export const metadata: Metadata = {
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  metadataBase: site.origin ? new URL(site.origin) : undefined,
  robots: { index: indexable, follow: indexable },
  openGraph: {
    type: "website",
    title,
    description: site.description,
    siteName: site.name,
    url: site.origin,
    images: site.origin && site.ogImage ? [{ url: site.ogImage, width: 1200, height: 630, alt: site.name }] : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: "#08090B",
  viewportFit: "cover",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const mobileLinks = contactLinks.filter(link => link.label === "Call" || link.label === "WhatsApp");
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className={mobileLinks.length ? "has-contact-bar" : undefined}>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header navigation={site.navigation} />
        {children}
        <footer className="site-footer">
          <div className="page-shell footer-grid">
            <Link href="/#home" className="wordmark-link" prefetch={false}><Wordmark /></Link>
            <div>
              <p>{site.tagline} A more considered approach.</p>
              <small>© {new Date().getUTCFullYear()} {site.name}</small>
            </div>
            <nav aria-label="Footer navigation">
              {site.privacyNotice && <Link href="/privacy">Privacy</Link>}
              <Link href="/#contact" prefetch={false}>Contact</Link>
              {site.socials.map(link => link.href && <a key={link.label} href={link.href}>{link.label}</a>)}
            </nav>
          </div>
        </footer>
        {mobileLinks.length > 0 && (
          <nav className="contact-bar" aria-label="Quick contact">
            {mobileLinks.map(link => <a href={link.href} key={link.label}>{link.label}</a>)}
          </nav>
        )}
      </body>
    </html>
  );
}
