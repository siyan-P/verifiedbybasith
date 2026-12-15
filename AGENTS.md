# Project instructions
Read docs/PROJECT_SPEC.md, DESIGN_SYSTEM.md, CONTENT.md, IMPLEMENTATION_PLAN.md, ACCEPTANCE_CRITERIA.md, REFERENCES.md, ASSET_MANIFEST.json and CODEX_PROMPT.md before changing code. Inspect references and local images.
- Scope: Phase 01 landing page only. No inventory, catalogue, pricing, checkout, authentication, admin or CRM.
- Next.js App Router, React, strict TypeScript, Tailwind, CSS tokens. Server Components by default; interactive islands only. Stable compatible dependencies and committed lockfile.
- Mobile first; dark editorial automotive aesthetic; no generic SaaS styling, heavy video, scroll hijacking or unnecessary dependencies. Respect reduced motion and keyboard access.
- Centralize content, contact data and feature flags. Never fabricate reviews, inspection guarantees, founder biography, address or manufacturer affiliation. Hide unavailable modules and links.
- Use local assets, explicit dimensions, responsive sizing and optimized formats. Treat concept images as illustrative; do not present as actual stock.
- Protect secrets; validate enquiries on server; rate-limit; no personal data in logs or analytics; never fake successful delivery.
- Preserve existing files, avoid destructive commands. Run lint, typecheck, unit tests, production build and applicable Playwright tests; report actual results and unresolved issues.
- Record assumptions, changed files, pending assets and deployment steps. Read acceptance criteria before declaring completion.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
