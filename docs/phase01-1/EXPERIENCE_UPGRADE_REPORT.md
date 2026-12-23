# Phase 01.1 Cinematic Experience

## Experience

The existing Next.js landing page retains its headline, calls to action, navigation, enquiry form and SEO configuration. The first view uses the original responsive poster. The next scene places the supplied transparent coupe over the independent dusk background and a grounding shadow. GSAP ScrollTrigger moves the two layers at different rates. The scene draws on the pacing of Apple’s product chapters, with the site’s existing automotive imagery, gold accents and Manrope and Inter typography. [Apple AirPods Pro experience](https://www.apple.com/in/airpods-pro/) · [GSAP ScrollTrigger documentation](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)

- The editorial statement reveals by line, and the existing brand story uses a masked showroom reveal.
- On tall desktop viewports, the verification visual stays in place while condition, history, documentation and consultation scroll alongside it. The artwork crossfades to follow the active chapter. Tablet, phone, reduced-motion and script-disabled views show the chapter images in the reading flow.
- The collection uses native radio controls with keyboard selection, a manual image crossfade and the existing category enquiry links. The selected category still prefills the same form.
- The craftsmanship scene has four measured hotspots on the full, uncropped vehicle canvas. Exterior, wheel, lighting and interior buttons mirror the matching text controls and update a fixed-size image area and a live detail summary.
- A scroll-linked line follows the existing journey. The gallery retains its lazy-loaded imagery and native lightbox. The header keeps the existing anchors and marks the current section for keyboard and screen reader users.

## Runtime and rollout

GSAP 3.15.1 is the sole added dependency. A scoped GSAP media context cleans up ScrollTriggers and inline transforms on resize, preference changes and navigation. Wide layouts request the animation chunk after scrolling. Phones request it near the journey, use the original portrait poster, and skip layered scene motion and sticky chapters. Basic reveals use CSS and one native intersection observer. GSAP initialization failure restores the inline verification images. The CTA and form fields remain in normal document flow.

The six independent switches default to enabled. Set a value to `false` and rebuild to roll it back.

| Environment variable | Effect |
| --- | --- |
| `CINEMATIC_SCROLL_MOTION` | ScrollTrigger runtime, sticky verification treatment and scroll progress |
| `CINEMATIC_HERO_DEPTH` | Secondary layered hero scene and desktop opening parallax |
| `CINEMATIC_VERIFICATION` | Illustrated chapters in place of the original four-step grid |
| `CINEMATIC_COLLECTION` | Manual category showcase in place of the original category cards |
| `CINEMATIC_HOTSPOTS` | Interactive craftsmanship section |
| `CINEMATIC_JOURNEY_PROGRESS` | Journey progress line |

WebGL and image sequences remain disabled. The kit contains concept crops and a single alpha cutout. A production sequence or 3D treatment requires coherent frames or an approved optimized model. Pointer tilt was omitted because the manual crossfade already communicates selection and works consistently across input types.

## Screenshots

Production builds were captured at 1440 × 900 and 390 × 844. The baseline is the local Phase 01 commit `6bd9d19`. The Vercel homepage returned HTTP 200 when checked.

| View | Phase 01 | Phase 01.1 |
| --- | --- | --- |
| Desktop opening | [Before](validation/phase01-desktop-hero.webp) | [After](validation/phase01-1-desktop-hero.webp) |
| Mobile opening | [Before](validation/phase01-mobile-hero.webp) | [After](validation/phase01-1-mobile-hero.webp) |
| Desktop chapters | | [Layered scene](validation/phase01-1-desktop-scene.webp), [verification](validation/phase01-1-desktop-verification.webp), [craftsmanship](validation/phase01-1-desktop-craftsmanship.webp) |
| Mobile chapters | | [Scene transition](validation/phase01-1-mobile-scene.webp), [verification](validation/phase01-1-mobile-verification.webp), [craftsmanship](validation/phase01-1-mobile-craftsmanship.webp) |

## Validation

| Check | Result |
| --- | --- |
| Lint and TypeScript | Passed |
| Vitest | 16 passed using the threads pool |
| Playwright in Edge 159 | 27 passed across 14 widths from 320px to 1920px |
| Focused Playwright in Chrome 158 | 5 passed for chapter reversal, static fallback, hotspot keyboard and panel stability, mobile loading and axe |
| Automated accessibility | Zero axe violations in the tested desktop, mobile, open menu and gallery states |
| Production builds | Default feature configuration and all six cinematic switches disabled both passed |
| Assets | 17 kit images matched the manifest SHA-256 and file sizes. Responsive tests checked displayed images and hotspot alignment. |

Browser coverage also included rotation, missing imagery, reduced motion, keyboard-only use, focus restoration after Escape, anchor navigation, gallery and FAQ, form prefill and truthful mocked submission failure and acceptance. Firefox, Safari, physical devices and live enquiry delivery were outside this validation run.

## Performance comparison

Lighthouse 13.8.0 ran against local, indexable production builds on Windows with Node.js 22, Next.js 16.5.1 and Edge 159. Values are medians of three runs per profile. Mobile uses Lighthouse’s simulated throttling. The final audits ran after the automated browser tests.

| Lighthouse metric | Mobile Phase 01 | Mobile Phase 01.1 | Desktop Phase 01 | Desktop Phase 01.1 |
| --- | ---: | ---: | ---: | ---: |
| Performance | 94 | 96 | 100 | 100 |
| Accessibility | 100 | 100 | 100 | 100 |
| SEO | 100 | 100 | 100 | 100 |
| Largest Contentful Paint | 1.17 s | 1.37 s | 0.33 s | 0.37 s |
| Total Blocking Time | 299 ms | 228 ms | 22 ms | 12 ms |
| Cumulative Layout Shift | 0.00028 | 0.00028 | 0.00008 | 0.00008 |
| Total byte weight | 319.5 kB | 363.5 kB | 334.9 kB | 332.6 kB |

Playwright Resource Timing measured 144.7 kB of initial compressed JavaScript before the upgrade and 146.6 kB after it on both viewports. The first visit to the journey brought the upgraded runtime total to 191.8 kB. Before scrolling, resource transfer excluding the HTML navigation was 259.3 → 272.1 kB on mobile and 302.2 → 296.3 kB on desktop. Lighthouse uses a separate measurement window and includes document transfer.

Mobile LCP increased by about 0.21 s and stayed under the 2.5 s target. The increase in mobile byte weight is visible in the audit even though the initial script change was about 2 kB. TBT is a lab metric and field INP is pending real usage data.

Raw measurements are available for [baseline mobile](validation/phase01-mobile-lighthouse.json), [upgraded mobile](validation/phase01-1-mobile-lighthouse.json), [baseline desktop](validation/phase01-desktop-lighthouse.json), [upgraded desktop](validation/phase01-1-desktop-lighthouse.json), [baseline transfer](validation/phase01-transfer.json) and [upgraded transfer](validation/phase01-1-transfer.json).

## Production asset and launch needs

The local kit provides low-resolution illustrative concepts. The windshield and rear bumper show traces of the prototype alpha mask. The website frames the cutout against dark surfaces and trims the stray rear edge in CSS. Replace these concepts with licensed higher-resolution photographs and a professionally finished cutout. The new imagery is labelled as illustrative and makes no claims about vehicle availability, inspections or manufacturer affiliation.

Confirm the existing production contact, privacy and enquiry delivery settings before release. Browser coverage uses a mocked enquiry response. The upgrade is local to the workspace.
