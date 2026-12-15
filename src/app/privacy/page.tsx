import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy",
  alternates: { canonical: site.origin && site.privacyNotice ? "/privacy" : undefined },
  robots: site.privacyNotice ? undefined : { index: false, follow: false },
};

export default function Privacy() {
  return (
    <main id="main" tabIndex={-1} className="section utility-page">
      <div className="page-shell">
        <h1>Privacy notice</h1>
        {site.privacyNotice
          ? <div className="privacy-copy">{site.privacyNotice.split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
          : <p>The privacy notice is currently unavailable.</p>}
        <Link className="text-link" href="/">Back to home</Link>
      </div>
    </main>
  );
}
