import type { Metadata } from "next";
import { LocalImage } from "@/components/local-image";
import { ArrowUpRight, Plus } from "lucide-react";
import { CategoryLink } from "@/components/category-link";
import { EnquiryForm } from "@/components/enquiry-form";
import { Gallery } from "@/components/gallery";
import { LandingMotion } from "@/components/landing-motion";
import { categories, faqs, hero, journey, standards, story, trust } from "@/content/landing";
import { contactLinks, site } from "@/config/site";
import { features } from "@/config/features";
import { getEnquiryConfig } from "@/lib/enquiries/delivery";
import { intentOptions } from "@/lib/enquiries/validation";

export const metadata: Metadata = { alternates: { canonical: site.origin ? "/" : undefined } };

function SectionHeading({ id, eyebrow, title }: { id: string; eyebrow: string; title: string }) {
  return <><p className="eyebrow" data-reveal>{eyebrow}</p><h2 id={id} data-reveal>{title}</h2></>;
}

function Steps({ items }: { items: string[][] }) {
  return (
    <ol className="steps-grid">
      {items.map(([title, description], index) => (
        <li className="step" key={title} data-reveal>
          <span className="eyebrow step-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <h3>{title}</h3>
          <p>{description}</p>
        </li>
      ))}
    </ol>
  );
}

export default function Home() {
  const enquiryEnabled = Boolean(getEnquiryConfig());

  return (
    <main id="main" tabIndex={-1}>
      <LandingMotion />
      <section id="home" tabIndex={-1} className="hero" aria-labelledby="hero-heading">
        <link rel="preload" as="image" fetchPriority="high" href={hero.mobile.src} media="(width < 768px)" />
        <link rel="preload" as="image" fetchPriority="high" href={hero.desktop.src} media="(width >= 768px)" />
        <picture className="hero-media">
          <source media="(width < 768px)" srcSet={hero.mobile.src} width={hero.mobile.width} height={hero.mobile.height} />
          {/* Direct art-directed WebPs avoid re-encoding the lightweight concept crops. */}
          <img {...hero.desktop} alt="" fetchPriority="high" />
        </picture>
        <div className="page-shell hero-inner">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 id="hero-heading">{hero.heading[0]}<br />{hero.heading[1]}</h1>
          <p className="hero-description">{hero.description}</p>
          <div className="hero-actions flex flex-wrap">
            <a className="button" href="#experience">Discover the experience <ArrowUpRight size={15} aria-hidden /></a>
            <a className="button button-outline" href="#contact">Talk to an advisor</a>
          </div>
        </div>
      </section>

      <div className="trust-strip">
        <ul className="page-shell trust-list">
          {trust.map(item => <li key={item} data-reveal><span aria-hidden="true" />{item}</li>)}
        </ul>
      </div>

      <section id="about" tabIndex={-1} className="section section-light" aria-labelledby="about-heading">
        <div className="page-shell split-grid">
          <div className="media story-image" data-reveal>
            <LocalImage {...story.image} alt={story.image.alt} sizes="(min-width: 1600px) 670px, (min-width: 768px) 44vw, 90vw" />
          </div>
          <div>
            <SectionHeading id="about-heading" eyebrow={story.eyebrow} title={story.heading} />
            <p className="section-copy" data-reveal>{story.description}</p>
            <p className="caption">Illustrative showroom concept</p>
          </div>
        </div>
      </section>

      <section id="standard" tabIndex={-1} className="section standards" aria-labelledby="standard-heading">
        <div className="page-shell">
          <SectionHeading id="standard-heading" eyebrow="Our philosophy" title="Confidence in every detail." />
          <Steps items={standards} />
        </div>
      </section>

      <section className="section collection" aria-labelledby="collection-heading">
        <div className="page-shell">
          <SectionHeading id="collection-heading" eyebrow="Automotive collection" title="Explore the extraordinary." />
          <div className="category-grid">
            {categories.map(({ id, label, description, width, height, alt }) => (
              <article key={id} className="category" data-reveal>
                <div className="media category-image">
                  <LocalImage src={`/images/categories/${id}.webp`} alt={alt} width={width} height={height}
                    sizes="(min-width: 1600px) 350px, (min-width: 1024px) 23vw, (min-width: 768px) 30vw, 45vw" />
                </div>
                <h3>{label}</h3>
                <p>{description}</p>
                <CategoryLink id={id} label={label} />
              </article>
            ))}
          </div>
          <p className="caption">Illustrative categories. Images are AI-generated concepts.</p>
        </div>
      </section>

      <section id="experience" tabIndex={-1} className="section section-light journey" aria-labelledby="experience-heading">
        <div className="page-shell">
          <SectionHeading id="experience-heading" eyebrow="The experience" title="Your journey. Our attention to detail." />
          <Steps items={journey} />
        </div>
      </section>

      <section id="gallery" tabIndex={-1} className="section" aria-labelledby="gallery-heading">
        <div className="page-shell">
          <SectionHeading id="gallery-heading" eyebrow="Automotive lifestyle" title="The finer details." />
          <Gallery />
          <p className="caption">AI-generated concept imagery.</p>
        </div>
      </section>

      <section className="section section-light" aria-labelledby="faq-heading">
        <div className="page-shell">
          <SectionHeading id="faq-heading" eyebrow="Frequently asked questions" title="Good to know." />
          <div className="faq-list">
            {faqs.map(([question, answer], index) => (
              <details key={question} name="landing-faq" data-reveal>
                <summary>{question}<Plus size={19} aria-hidden /></summary>
                <p>{index === 1 && !enquiryEnabled
                  ? contactLinks.length ? "Use one of the contact options listed below." : "Enquiries are currently unavailable."
                  : answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" tabIndex={-1} className="section contact-section" aria-labelledby="contact-heading">
        <div className="page-shell split-grid">
          <div>
            <SectionHeading id="contact-heading" eyebrow="Connect with us" title="Your next exceptional car awaits." />
            <p className="section-copy" data-reveal>Start a conversation. Tell us what you’re looking for.</p>
            {site.contact.address && <address>{site.contact.address}</address>}
            {contactLinks.length > 0 && <ul className="contact-links">
              {contactLinks.map(link => <li key={link.label}><a className="text-link" href={link.href}>{link.label}<ArrowUpRight size={15} aria-hidden /></a></li>)}
            </ul>}
          </div>
          {features.enquiryForm && <EnquiryForm enabled={enquiryEnabled} intents={intentOptions} />}
        </div>
      </section>
    </main>
  );
}
