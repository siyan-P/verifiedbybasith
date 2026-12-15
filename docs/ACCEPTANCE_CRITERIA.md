# Acceptance criteria
- Original premium editorial design consistent with references; no generic template. Functional anchors, nav and mobile menu, gallery, FAQ and prefill.
- Test 320, 375, 390, 768, 1024, 1440, 1920px and intermediates. No overflow, broken images, broken links, unexpected console errors. Mobile safe areas.
- WCAG 2.2 AA goal: semantic landmarks, one H1, skip link, keyboard, focus visible, adequate contrast, dialog focus trap/restore and Escape, descriptive alt, labels/error announcements, reduced motion.
- Production Lighthouse performance >=95, accessibility >=95, SEO 100 as targets; mobile throttled audit. LCP <=2.5s, INP <=200ms, CLS <=0.1 at 75th percentile field data once available. Record environment and results; no guaranteed scores.
- Budgets: desktop hero <350KB, mobile <180KB, gallery <150KB each, initial compressed JS <200KB, initial mobile transfer <1MB, fonts <150KB. Optimize responsive images and fonts, lazy below fold; no third-party embeds by default.
- Unit validation tests, feature flags; Playwright nav, keyboard, category prefill, form success/failure with mocked provider, FAQ, lightbox; separately test real configured delivery prior to launch. No personal data in analytics/logs, secrets server-only, server rate limit and spam controls.
- SEO metadata, canonical domain, sitemap, robots, approved structured data, staging noindex. HTTPS, production env, approved policy and imagery. Hide unavailable sections. No fake business claims.
- Run npm run lint, npm run typecheck, npm run test, npm run build, e2e scripts; report actual output and blockers. No catalogue or pricing code. Document reusable architecture and deployment.
