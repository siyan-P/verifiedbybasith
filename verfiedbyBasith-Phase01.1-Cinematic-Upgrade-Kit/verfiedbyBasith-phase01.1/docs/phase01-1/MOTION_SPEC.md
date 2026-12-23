# Motion system and timeline

## Tokens
Fast 0.2s; standard 0.35s; reveal 0.65s; cinematic 1s; stagger 0.08s; reveal distance 24px; hover scale 1.04; maximum tilt 4deg. GSAP power3.out and power2.inOut, CSS cubic-bezier(0.22,1,0.36,1). Animate opacity and transform; avoid continuous blur, layout changes and permanent will-change.

## Hero choreography
Desktop only, opt in after testing. Scroll range approximately 0.8 viewport heights beyond opening scene; tune to layout, not a fixed long pin. Map normalized progress:
| Progress | State |
|---|---|
| 0–0.20 | Opening composition, image and CTA immediately available |
| 0.20–0.50 | Background translate Y 0 to 24px; foreground scale 1 to 1.06 and translate Y 0 to -12px |
| 0.35–0.65 | Opening headline moves -24px and fades, without hiding a focused CTA |
| 0.55–0.85 | Secondary statement “Every detail matters” reveals |
| 0.85–1 | Release into next section |
Use native sticky or scoped ScrollTrigger. Scrub around 0.4s if appropriate. Clamp transforms, avoid exposed edges. Static poster remains fallback. Mobile: static or short 16px reveal, no extended pin. Reduced motion: no scroll-linked movement; all text visible in document order.

## Other modules
Editorial: mask each line, 0.65s, 0.08s stagger; use one accessible text node. Brand story: mask image from bottom, slight scale 1.03 to 1. Verification: desktop sticky visual, active chapter from IntersectionObserver or ScrollTrigger, 0.35–0.5s image crossfade; mobile images inline. Collection: manual selection and crossfade, no auto advancement; pointer tilt only fine pointer. Hotspots: accessible buttons, pressed state and linked detail panel; no perpetual pulse. Journey: progress line scaleX or scaleY based on scroll, labels remain visible. Gallery: reveal once; subtle 12–20px parallax only on capable desktop. Navigation: 0.2s color transition, active link; menu focus management. Contact: heading only, no animated fields.

## Runtime
Use scoped GSAP context/useGSAP and gsap.matchMedia. Kill triggers, observers and listeners when unmounted. No competing timelines on same transform. Refresh after relevant layout changes, not on every scroll. Keep default CSS visible before JS. Avoid animating focused controls out of view. Respect prefers-reduced-motion and pointer capabilities; do not use UA sniffing as sole capability test.

## Optional modules (disabled)
Canvas sequence: only coherent licensed 36–90 frames, progressive loading, bounded cache, DPR cap, redraw only when frame changes, static poster on error/reduced motion; measure bytes before enabling. True 3D: only licensed GLB/GLTF with optimized geometry/textures, dynamically import React Three Fiber/Drei if compatible, demand render, orbit and reset, accessible 2D alternative, WebGL context loss handling, no initial load. No 3D assets included.
