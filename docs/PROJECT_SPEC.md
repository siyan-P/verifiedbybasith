# Project specification
## Vision
Luxury automotive boutique rather than used-car marketplace. Founder-led identity, trust, careful selection, personalized service. English first. Premium pre-owned cars is preferred customer-facing terminology. Brand spelling and business details require approval.
## Scope and section order
| ID | Module | Requirements |
|---|---|---|
| A01 | Header | Transparent over hero; sticky dark after scroll; anchor links; enquiry CTA; accessible mobile overlay |
| A02 | Hero | Desktop and mobile image compositions, eyebrow, H1, description, two CTAs; 80–95 viewport percent, static by default |
| A03 | Trust strip | Carefully curated, transparency first, personalized experience; claims approved before publication |
| A04 | Story | Editorial split section; founder photo and actual biography when provided, otherwise generic brand philosophy |
| A05 | Verification | Condition, history, documentation, consultation; no unverified guarantees |
| A06 | Manufacturers | Optional approved logo strip; no implied affiliation |
| A07 | Category preview | Sedans, SUVs, performance, electric; category CTA prefills enquiry, not inventory |
| A08 | Journey | Discover, consult, experience, own; horizontal desktop, vertical mobile |
| A09 | Sell | Optional and disabled until confirmed |
| A10 | Gallery | Editorial grid, keyboard-accessible lightbox; client approved photos |
| A11 | Testimonials | Hide without approved genuine content |
| A12 | FAQ | Accessible accordion, approved answers |
| A13 | Contact | Enquiry form, verified phone/email/WhatsApp/directions links when configured |
| A14 | Footer | Brand, anchors, privacy, social links if valid |
| A15 | Mobile contact bar | Fixed, safe-area aware, only if verified channels available |

## Architecture
Next.js App Router, React, strict TypeScript, Tailwind CSS, CSS custom properties, Lucide, Zod, optional React Hook Form and Motion only if needed. Vitest and Playwright. Suggested Vercel deployment. Static landing content; interactive islands for header/menu, gallery, FAQ, enquiry. No database required if secure provider delivery is configured.

Routes now: `/`, `/privacy`, `POST /api/enquiries`. Future only: `/cars`, `/cars/[slug]`, `/brands/[slug]`, optional `/admin`. No broken links to future pages. No checkout, payments, finance calculator, filters, registration, inventory management or full CRM/CMS.

Suggested tree: src/app/{layout.tsx,page.tsx,globals.css,not-found.tsx,robots.ts,sitemap.ts,privacy/page.tsx,api/enquiries/route.ts}; src/components/{layout,sections,ui,forms}; src/config/{site.ts,features.ts}; src/content/landing.ts; src/lib/{enquiries,validation,analytics}; src/types; tests/{unit,e2e}. Shared UI Button, Container, Section, SectionHeading, OptimizedImage, Accordion, Reveal. Home page composes modules only. Header/footer/mobile bar shared via layout.

## Enquiries
POST JSON: name, phone, intent (buy|view|sell|general), optional preferredBrand, category, message, source, required consent=true. Response success:true/referenceId or success:false/message/optional fieldErrors. Validate lengths, phone normalization, intent and consent on server. Disable sell intent if not offered. Rate limiting (production shared store), bot protection, request size limit, duplicate prevention and secure provider adapter. Return suitable 400/429/503 errors; show success only after real provider acceptance. Do not send personal data to analytics or log payloads. Use environment variables; .env.example with placeholders. Hide or explicitly disable enquiry submission when provider unconfigured. Use verified direct contact when available.

## Configuration
site: name, tagline, description, contact (phone, whatsapp, email, address, googleMapsUrl), social (instagram, facebook, youtube), canonical domain, navigation. Empty fields hidden. Feature flags: enquiryForm true for development UI, whatsappContact false, sellYourCar false, brandShowcase false, testimonials false, heroVideo false, analytics false, vehicleCatalogue false, vehicleDetails false, vehiclePricing false. Production must have working enquiry or verified contact before launch.

## SEO and analytics
Title: verfiedby’Basith — Premium Pre-Owned Cars. Description: Discover a personalized approach to premium pre-owned automobiles with verfiedby’Basith. Connect with us to find your next exceptional car. Canonical confirmed domain, OG 1200x630 approved image, semantic headings, sitemap, robots, staging noindex, accurate Organization or AutoDealer schema only once business verified. No fabricated offer/review data. Optional consent-aware analytics: hero_cta_click, whatsapp_click, phone_click, category_interest, enquiry_start, enquiry_submit, enquiry_error, gallery_open, directions_click. No PII.
