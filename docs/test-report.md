# Phase 1 private review — 31 December 2026

**Verified application revision `538d1b5`: [GitHub Actions run 2](https://github.com/29NidaFatima/Meridian-Corporate-Website-Modernisation/actions/runs/52941058208) succeeded in 2m 33s.** Ubuntu, Node 22: clean npm installation, formatting, lint, typecheck, three Vitest tests, production build and 39/39 Playwright tests (13 per engine) passed. TC-09 and TC-11 passed in CI. The macOS Firefox profile issue is local. TC-08 still requires a protected HTTPS deployment.

**Hosted validation:** [GitHub Actions run 1](https://github.com/29NidaFatima/Meridian-Corporate-Website-Modernisation/actions/runs/52940490287) launched all three browsers. 31 tests passed. Eight Firefox refresh checks rejected HTTP 304 responses. The revised test requires 200 on first load, accepts 200 or 304 on refresh and verifies the same path and heading. See the [latest workflow](https://github.com/29NidaFatima/Meridian-Corporate-Website-Modernisation/actions/workflows/ci.yml) for results by revision.

Local macOS ARM64, Node 20.20.2, npm 10.8.2. See [foundation history](foundation-report.md) for earlier milestone findings.

Rechecked the eight live pages in Chromium. Each returned 200 with visible text identical to the audit snapshot. All seven expanded product groups matched after expansion settled. The [approval register](client-approvals.md) lists content differences.

| Review milestone                                | Changes                                                                                   | Validation                                                                                                                                                                      |
| ----------------------------------------------- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Replication and rebranding (AM-01–04,07)        | `company.json`, page routes, layout, Contact, Clients, Scroller, logos, rebranded tankers | Lint, typecheck, build and three Vitest checks passed. Browser checks identified the homepage title and undersized footer contact link; both corrected.                         |
| Presentation and accessibility (AM-05,06,09,10) | CSS, responsive banner, Navigation, Gallery, product layouts, image derivatives           | Build, lint, typecheck, three Vitest checks passed. WebKit caught transient low contrast while navigation faded in; removed that animation.                                     |
| Static QA (AM-01–10)                            | Tests, screenshots, Lighthouse summaries and documentation                                | Final Chromium 13/13, WebKit 13/13. Firefox profile startup failed on the first case; 12 unrun. Firefox stays enabled in CI. Local audit found zero dependency vulnerabilities. |

TC-01–07, TC-10, TC-13 and TC-14 passed for the exercised review journeys and the catalogue comparison. All eight exported paths and five design widths tested. No calls or emails sent. TC-12 mobile Lighthouse 12.8.2:

| Page                                              | Performance | Accessibility | Best practices | SEO |   LCP | CLS |
| ------------------------------------------------- | ----------: | ------------: | -------------: | --: | ----: | --: |
| [Home](evidence/final-lighthouse.json)            |          96 |           100 |            100 |  63 | 2.8 s |   0 |
| [Product list](evidence/products-lighthouse.json) |          97 |           100 |            100 |  63 | 2.5 s |   0 |

Review noindex limits SEO. Home LCP exceeded 2.5 seconds. No field INP measurement. Automated scans cannot certify accessibility. Current captures: [home](evidence/home1440.webp), [mobile](evidence/home375.webp), [tablet landscape](evidence/home1024.webp), [list](evidence/product-list1440.webp), [specialities](evidence/speciality-chemical1440.webp), [references](evidence/references1440.webp) and [logistics](evidence/logistics-and-warehouse1440.webp).

## Image quality, performance and carousel follow-up — 31 December 2026

Branch `feat/image-quality-carousel` (from `feat/phase-one` at `6cd7efe`) adds AI-enhanced responsive images, official high-resolution client marks where verified, the continuous accessible client carousel and the reference Product List flask icons. Full method, sources, decisions and captures are in [image-performance.md](image-performance.md).

- `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test` (4 files, 5 tests) and `npm run build` passed locally.
- Playwright passed 16/16 in Chromium and 16/16 in WebKit locally, including automatic carousel motion, hover/focus pause, Pause/Play, reduced-motion fallback, manual controls, responsive AVIF/WebP sources, lazy loading, SVG marks and flask icons. Local macOS Firefox still hits the pre-existing profile-folder startup issue; GitHub Actions is the three-engine check.
- Image transfer fell 43–70% on seven of eight routes and 2–36% on References; Lighthouse mobile performance moved 96→98 (home), 97→98 (Product List) and 97→96 (References, within run noise), with 100 accessibility, 100 best practices, 63 SEO and CLS 0 throughout.
- GitHub Actions: [run 52951064916](https://github.com/29NidaFatima/Meridian-Corporate-Website-Modernisation/actions/runs/52951064916) passed for application revision `2026d86` (Ubuntu, Node 22): clean install, format, lint, typecheck, 5 Vitest tests, build and 48/48 Playwright tests (16 per engine, including Firefox) passed.

| Page         | Before: Perf / LCP / bytes | After: Perf / LCP / bytes | Image bytes 375px before → after |
| ------------ | -------------------------- | ------------------------- | -------------------------------- |
| Home         | 96 / 2.8 s / 423 KB        | 98 / 2.5 s / 270 KB       | 257 → 130 KB                     |
| Product List | 97 / 2.5 s / 265 KB        | 98 / 2.4 s / 222 KB       | 73 → 31 KB                       |
| References   | 97 / 2.7 s / 312 KB        | 96 / 2.8 s / 307 KB       | 128 → 125 KB                     |

Evidence: [before](evidence/image-quality-before.json), [after](evidence/image-quality-after.json). Review-only `noindex` still limits SEO; official mark permissions and six retained logos remain open approvals.

## Email configuration — 31 December 2026

Branch `feat/email-configuration` (from `feat/phase-one` at `3cfa715`) adds optional build-time `CONTACT_EMAIL` configuration for the public contact blocks. See [email-configuration.md](email-configuration.md) for setup, validation and the separate live-mailbox/DNS release steps.

- Local checks passed: `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test` (6 files, 10 tests) and `npm run build`.
- Default build: `out/index.html` contains no `mailto:` link and keeps the proposed address with `(proposed)`.
- Configured build (`CONTACT_EMAIL=sales@example.com`): `out/index.html` contains two `mailto:` links (header compact strip and footer contact block) and no proposed label. Invalid input (`CONTACT_EMAIL='not an email'`) failed the build with `CONTACT_EMAIL must be a single valid email address when set.`
- Playwright Chromium 17/17 and WebKit 17/17 passed locally (34 passed); local macOS Firefox is affected by the known profile-folder startup issue, so GitHub Actions is the three-engine check.
- The static-route image check now forces each lazy image eager before polling `naturalWidth`, because headless WebKit on Ubuntu can defer below-fold lazy loads during scripted scrolling. Lazy-loading attributes remain asserted by the responsive-media test.
- GitHub Actions: [run 52958516583](https://github.com/29NidaFatima/Meridian-Corporate-Website-Modernisation/actions/runs/52958516583) passed for application revision `8780a0b` (Ubuntu, Node 22): format, lint, typecheck, 10 Vitest tests, build and 51/51 Playwright tests (17 per engine, including Firefox) passed.
