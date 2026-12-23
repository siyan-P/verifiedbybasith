# verifiedbybasith

Phase 01 is a premium pre-owned automotive landing page. The supplied project brief, design references and concept images remain in `docs/`, `references/` and `public/`. The public spelling and wordmark are provisional. The AI-generated landing page images are concept material pending replacement with licensed client photography.

## Local development

Use Node.js 22 or later and npm.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. A fresh installation shows the landing page and category prefill. Online submission is disabled until the server configuration and approved privacy notice are available. Missing direct contact, social and privacy links are hidden.

The [Phase 01.1 experience report](docs/phase01-1/EXPERIENCE_UPGRADE_REPORT.md) records the cinematic changes, motion switches, screenshots and validation results.

## Project structure

- `src/app` contains the landing page, global layout, privacy route, metadata and enquiry endpoint. The landing content renders on the server. The mobile menu, gallery, category selection and form use small client components. The FAQ uses native HTML disclosures.
- `src/content/landing.ts` holds copy, available enquiry categories and local media metadata. The categories describe vehicle types for consultation.
- `src/config` holds site configuration, navigation and feature flags. `src/lib/enquiries` contains validation, rate limiting and the delivery adapter.
- `tests` covers server validation and provider responses, desktop and mobile layouts, keyboard interactions, accessibility and the enquiry flow.

## Validation

```sh
npm run lint
npm run typecheck
npm run test
npx playwright install chromium
npm run test:e2e
npm run build
npm run start
```

Playwright runs against an isolated local server and intercepts enquiry requests with mock responses. To use an installed Edge browser, set `PLAYWRIGHT_CHANNEL=msedge`. Screenshots are saved in `test-results/` for the 390px and 1440px layouts. To repeat the mobile audit, serve the production build and run the Lighthouse CLI with its default mobile settings.

```sh
npx lighthouse http://localhost:3000 --only-categories=performance,accessibility,seo
```

See [PLANS.md](PLANS.md) for the validation record.

## Staging and production

1. Use Node.js 22 on the host. Copy `.env.example` into your local environment or enter the values in the hosting dashboard. Keep `SITE_INDEXABLE=false` on previews and use the build-time configuration for public details. Rebuild after changing public copy, contact details or metadata.
2. Confirm the public name, approved wordmark, tagline, services, FAQ, direct contact channels, and social links. Replace the concept images with licensed desktop and mobile photos. Update the corresponding dimensions, alt text, captions and asset manifest. Supply the approved 1200×630 share image as a local file under `public/images/` and set `APPROVED_OG_IMAGE_PATH`. [Image configuration](https://nextjs.org/docs/app/api-reference/components/image)
3. Publish client-approved privacy copy via `APPROVED_PRIVACY_NOTICE`. Separate plain-text paragraphs with blank lines. Before accepting enquiries, confirm the controller, provider disclosures, retention and deletion process with the client.
4. Configure Resend with a verified sending domain, a restricted sending key and the approved recipient. Configure a dedicated Upstash Redis database for rate limiting. Set a unique random `ENQUIRY_HMAC_SECRET` of at least 32 characters. The service stores a keyed digest of the client IP in Redis for ten minutes and allows five requests per window. Resend receives a keyed idempotency key so identical submissions can be retried without a second email within its idempotency window. [Resend idempotency keys](https://resend.com/changelog/idempotency-keys) · [Upstash Redis REST API](https://upstash.com/docs/redis/features/restapi)
5. On Vercel the endpoint uses the platform’s forwarded client IP. On another host, configure a trusted ingress to overwrite the named `ENQUIRY_TRUSTED_IP_HEADER` with a single client IP and prevent access to the app around that ingress. Submission requires the trusted header, delivery settings and privacy copy. [Vercel request headers](https://vercel.com/docs/headers/request-headers)
6. Configure the approved HTTPS domain as `SITE_URL` and redirect other hostnames to it. Verify the privacy route and canonical metadata. Send an authorized test enquiry and confirm mailbox delivery and retry behavior. Release with `SITE_INDEXABLE=true` after approval; verify robots and sitemap on the public hostname. Publish business structured data once the corresponding client facts are verified.
7. After launch, measure the field Core Web Vitals and repeat the production audit with approved assets and configured contact channels.

The form applies server-side validation, a request size limit, a honeypot and shared rate limiting. It reports success after the provider accepts the message. Enquiry payloads are excluded from application logs and analytics. Selling, manufacturer logos, testimonials and analytics are disabled pending approved content or configuration.
