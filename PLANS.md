# Phase 01 implementation checklist

- [x] Read the project instructions and all documentation. Inspect the desktop, mobile, HTML and moodboard references and all nine supplied automotive images.
- [x] Scaffold Next.js App Router, strict TypeScript and Tailwind CSS. Self-host the Latin Manrope and Inter variable fonts. Include the npm lockfile.
- [x] Build the responsive landing sections and wire mobile navigation, category enquiry prefill, the native FAQ and the gallery lightbox.
- [x] Add server-side enquiry validation, payload limits, a honeypot, shared rate limiting and idempotent delivery. Gate submission on configured delivery and approved privacy copy.
- [x] Add the privacy route, metadata, canonical URL configuration, robots, sitemap and staging noindex.
- [x] Run lint, type checking, unit and responsive browser tests, and the production build. Inspect desktop and mobile screenshots, run accessibility checks and audit both staging and indexable production builds.
- [x] Record architecture, configuration and deployment steps in [README.md](README.md).
- [ ] Secure client launch approvals and verify live enquiry delivery before enabling indexing on the public domain.

## Decisions and files

- `src/app` and `src/components` implement the landing, shared shell, privacy route, enquiry endpoint and interactive components. The supplied concept images are preserved, with reversible crops and illustrative captions. The text wordmark and icon are provisional.
- `src/config` and `src/content` hold feature flags, contact links, copy and asset details. The category preview prefills a consultation enquiry. Optional services, manufacturer logos, testimonials and analytics stay disabled pending approvals or configuration.
- `src/lib/enquiries` implements the Resend provider adapter and shared Upstash Redis rate limit. A new install renders the form preview with entry of personal data and submission disabled. `.env.example` describes the required settings.
- Project configuration, `package-lock.json` and tests are present in this starter-kit folder. The supplied folder has no Git metadata.
- The landing page uses its existing photography for a one-time hero entrance. `src/app/globals.css` defines the motion and `src/components/landing-motion.tsx` reveals elements marked in `page.tsx` and `gallery.tsx` as they enter the viewport. The reveal requires no animation dependency, respects reduced motion and leaves content visible before hydration. The landing Playwright suite covers scroll reveals and reduced motion. The existing launch dependencies below also apply to this update.

## Validation record

Windows, Node.js 22.22.0, Next.js 16.5.1, Microsoft Edge 158 and Lighthouse 13.8.0. The local mobile Lighthouse runs used simulated throttling.

- `npm run lint`, `npm run typecheck` and `npm run build` passed.
- `npm run test` passed 16 tests, covering validation, duplicate keys, rate limiting, error cases and acceptance responses through mocked services.
- `npm run test:e2e` passed 18 tests in Edge, including 13 widths from 320px to 1920px, anchor navigation, keyboard focus, modal focus restoration, FAQ, category prefill and mocked enquiry success and failure. The axe desktop, mobile, menu and gallery scans found zero automated WCAG violations. Reviewed the 390px and 1440px screenshots in `test-results/`.
- `npm audit` reported zero known vulnerabilities for the installed lockfile.
- The staging production smoke test confirmed noindex and HTTP 503 for an unconfigured enquiry endpoint. The temporary indexable build passed canonical, robots and sitemap checks using a loopback URL. The default staging build was restored.

| Mobile Lighthouse profile | Performance | Accessibility | SEO | LCP | TBT | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Staging production build | 93 | 100 | 66 | 1.2 s | 320 ms | 0.0003 |
| Indexable production test build | 95 | 100 | 100 | 1.2 s | 258 ms | 0 |

Staging SEO reflects the required `noindex`. Font preloading and metric-adjusted fallbacks reduced the first staging audit’s CLS from 0.022 to 0.0003. Server-rendered responsive image markup reduced the compressed JavaScript transfer to 147 kB. Initial mobile transfer was 319 kB including 73 kB of fonts. The original desktop and mobile hero crops are 20.5 kB and 15.0 kB. The largest gallery source is 22.5 kB. Core Web Vitals field data and field INP are pending a live release.

## Homepage motion verification

The homepage motion update passed lint, type checking, the production build, all 16 unit tests with the Vitest threads pool, and all 20 Playwright tests in Edge against a production test build. Browser coverage included responsive layout, one-time reveals, reduced motion, keyboard navigation and automated accessibility checks. The 390px and 1440px screenshots were reviewed.

## Launch dependencies

- Confirm public spelling, logo, tagline, client copy, services, contact channels and social links.
- Replace the AI-generated concept assets with licensed client photography and supply an approved social share image.
- Approve the privacy notice and retention process. Configure Resend, shared rate limiting and a trusted client-IP header where required. Verify a real enquiry reaches the approved mailbox.
- Confirm the canonical domain and HTTPS setup. Publish accurate business structured data once approved client facts are available.
