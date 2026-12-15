# Design system
Modern automotive luxury: 70% dark, 25% neutral, 5% accent as a guide. Cinematic images, editorial spacing, restrained borders, minimal radii, warm ivory contrast sections. Avoid generic SaaS cards, neon, glassmorphism, gradients except functional contrast overlays, splash screens and autoplay mobile video.

| Token | Value |
|---|---|
| background | #08090B |
| surface | #111316 |
| graphite | #202328 |
| primary | #C5A572 |
| ivory | #F5F3EE |
| muted | #A1A1AA |
| container | 1440px |
| page padding | clamp(20px,4vw,72px) |
| section spacing | clamp(64px,8vw,128px) |
| hero font | clamp(2.375rem,6vw,6rem) |
| heading font | clamp(1.75rem,4vw,3.75rem) |
| radii | 4px / 8px |
| transitions | 200 / 350 / 600ms |
| ease | cubic-bezier(.22,1,.36,1) |

Manrope display, Inter body, optional Cormorant Garamond editorial accent. Self-host optimized fonts with fallback; no font files included. Desktop hero 72–96px, mobile 38–48px; section heading 44–60 / 28–36; body 16–18 / 15–16. Use sufficient contrast, particularly gold text on light surfaces (use dark ink instead).

Breakpoints: 320–479 small mobile, 480–767 mobile, 768–1023 tablet, 1024–1439 desktop, 1440–1919 large, 1920+ ultra-wide. Test intermediate widths. Separate hero crops, inline vs hamburger nav, split vs stacked story, 3–4 vs 1–2 category columns, horizontal vs vertical journey, safe-area mobile contact bar. Touch targets preferably 44px. No horizontal overflow. Header anchor offset and contact bar must not obscure content.

Motion: subtle opacity/transform reveals 15–25px, 200–600ms, hover scale, header fade, accessible gallery overlay and accordion. Respect prefers-reduced-motion; no scroll hijacking. Content visible without optional JS.

Image guidance: ideal production hero 2560x1440 desktop (<350KB), 1080x1440 mobile (<180KB), gallery/category 1200x900 (<150KB). Included concept crops are smaller native resolutions; do not upscale and claim high-res quality. Replace before production. Use next/image sizes, explicit aspect ratio and preload only LCP asset.
