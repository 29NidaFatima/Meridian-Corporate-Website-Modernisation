# Apex Meridian — Corporate Website Modernisation

**Repository:** `apex-meridian-web`  
**Phase:** 1 — Website Replication & Enhancement  
**Reference:** https://www.sehammunshi.com  
**Brand:** Apex Meridian Co. Ltd — Trading in Industrial Chemicals and Services

## 1. Objective and scope

Rebuild the reference website from scratch, preserving its approved content, page hierarchy, navigation, product categories and user journeys. The written client instruction is to clone the existing website as it is; the verbal instruction adds responsiveness and image-quality improvements. Treat fidelity as the baseline and enhancements as non-disruptive refinements. Obtain approval before substantial visual or functional changes. Do not invent company facts or silently transfer old-company credentials, clients, addresses or certifications to the new company. Use the supplied Apex Meridian logo. Confirm permission to reuse source content and imagery before publication.

Phase 1 delivers a reviewable website. Phase 2 covers approved domain registration, production hosting and business email configuration. Do not purchase services or modify the existing website during Phase 1.

## 2. Technology decisions

| Layer | Choice | Rationale |
|---|---|---|
| Framework | Next.js App Router | Static HTML, routing, metadata and reusable layouts |
| Language | TypeScript (strict) | Explicit contracts and maintainability |
| Styling | Tailwind CSS | Responsive, consistent styling |
| Icons | Lucide React | Consistent lightweight icons |
| Content | Typed local data / JSON | No database required for approved static content |
| Testing | Vitest, React Testing Library, Playwright | Unit, component and browser coverage |
| Quality | ESLint, Prettier, TypeScript | Automated consistency checks |
| CI | GitHub Actions | Repeatable validation |
| Preview | Vercel, on a plan permitting the intended use | Review links and automated builds |
| Production | Hostinger static hosting, subject to approval | Compatible with existing provider |

Use supported stable dependency versions, commit the lockfile, and document the Node version. Configure `output: 'export'` in Next.js. Use `trailingSlash: true` where appropriate for directory-based static hosting. Static export does not support runtime API routes, server actions or default server-side image optimisation. Use pre-optimised local images or a compatible image loader; validate the exported `out/` directory on a static server. Avoid a dedicated backend, CMS, database, animation library or state-management dependency unless a verified requirement warrants it.

## 3. Discovery and content inventory (mandatory first step)

Inspect the reference site in a browser at desktop and mobile sizes. Follow every navigation item, dropdown, internal link and relevant downloadable resource. Record URL, title, section order, content, imagery, interactions, contact details and responsive behaviour in `docs/content-inventory.md`. Capture reference screenshots privately where permitted. Record inaccessible pages and unknown functionality instead of guessing. Confirm the following provisional sitemap against the live reference before implementation:

- Homepage / About Us
- Products & Services overview
- Bulk Chemicals
- Speciality Chemicals
- Cleaning & Disinfection
- Product List
- Logistics & Warehouse
- References
- Contact Us

Create a source-to-target route mapping and a content approval status for each page. Preserve the actual reference labels and order when they differ from this provisional list. Mark old-company-specific information as pending approval; use explicit review placeholders where necessary. Do not copy third-party source code or scrape restricted assets. Keep a record of image provenance and reuse permissions.

## 4. Functional requirements and acceptance criteria

| ID | User story / requirement | Acceptance criteria |
|---|---|---|
| AM-01 | As a visitor, I can navigate the same information hierarchy as the reference. | All verified pages and menu items exist; internal links work; no unexpected 404s. |
| AM-02 | As a visitor, I can recognise the new company. | Supplied logo and approved name appear consistently; legacy branding is not accidentally retained. |
| AM-03 | As a visitor, I can read the original approved company information. | Sections, wording and order match the approved inventory; unverified claims are flagged. |
| AM-04 | As a buyer, I can browse chemical products and services. | Approved product names, categories and details match the source inventory; no invented products. |
| AM-05 | As a visitor, I can use the site on mobile, tablet and desktop. | No unintended horizontal overflow at 320, 375, 768, 1024 and 1440 px; menus and tables remain usable. |
| AM-06 | As a visitor, I can view clear, fast-loading images. | Correct aspect ratios, responsive sizing, appropriate alt text, no stretched or visibly degraded assets. |
| AM-07 | As a visitor, I can access contact information and existing enquiry functionality. | Approved contact links work; if a form exists, validate its fields and states. Actual delivery requires an approved endpoint and recipient; never simulate success. |
| AM-08 | As a reviewer, I can evaluate a deployed build. | Preview URL loads over HTTPS; direct navigation and refresh work for every route; no blocking console errors. |
| AM-09 | As a maintainer, I can update content safely. | Typed content files, reusable components, documented setup and passing checks. |
| AM-10 | As a keyboard or assistive-technology user, I can navigate the website. | Semantic landmarks, logical headings, visible focus, labelled controls and keyboard-operable navigation. |

Search/filter, new pages, multilingual support, admin dashboards and new enquiry workflows are optional changes requiring approval, not baseline scope.

## 5. Design and performance standards

- Preserve reference section order, navigation and recognisable layout. Improve spacing, typography, alignment and responsive behaviour without redesigning the information architecture.
- Derive provisional navy, blue and green design tokens from the supplied logo; document final approved tokens in `docs/design-guidelines.md`.
- Use mobile-first layouts, responsive tables and accessible menus. Preserve image proportions; prefer appropriately sized WebP/AVIF where suitable. Do not upscale poor assets and claim improved detail; request original high-resolution assets or approved replacements.
- Use semantic HTML, WCAG 2.2 AA as a target, reduced-motion support and meaningful alt text. Avoid autoplay or heavy animations unless necessary for parity.
- Add unique page titles, descriptions, canonical URLs when production domain is known, and a production sitemap/robots policy. Keep review deployments out of search indexing; noindex is not access control.
- Target Lighthouse performance, accessibility, best practices and SEO scores of 90+ on representative pages where feasible; report measured results and limitations, not guaranteed scores. Aim for LCP <= 2.5 s, CLS <= 0.1 and INP <= 200 ms in real-user data when available.

## 6. Repository structure

```text
apex-meridian-web/
├── src/
│   ├── app/                    # App Router pages and shared layout
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── products/           # Routes derived from verified inventory
│   │   ├── logistics/
│   │   ├── references/
│   │   ├── contact/
│   │   └── not-found.tsx
│   ├── components/
│   │   ├── layout/             # Header, navigation, footer
│   │   ├── ui/                 # Shared primitives
│   │   └── sections/           # Page sections
│   ├── data/                   # Approved company and product content
│   ├── types/                  # Shared content contracts
│   └── lib/                    # Pure reusable helpers
├── public/images/              # Approved, optimised assets
├── docs/
│   ├── IMPLEMENTATION_PLAN.md
│   ├── content-inventory.md
│   ├── design-guidelines.md
│   ├── architecture.md
│   ├── test-cases.md
│   ├── test-report.md
│   ├── deployment.md
│   └── decisions.md
├── tests/
│   ├── unit/
│   ├── components/
│   └── e2e/
├── .github/workflows/ci.yml
├── .env.example                # Only if configuration is required
├── .gitignore
├── next.config.ts
├── package.json
└── README.md
```

Adapt routes to the verified source rather than treating this example tree as final. Do not create empty abstractions or unnecessary files.

## 7. Engineering standards

- Prefer server components for static content and client components only for interactivity. Keep components focused, composable and typed; avoid duplication and oversized page components.
- Separate content, presentation and logic. Use meaningful names, consistent formatting and explicit types; avoid `any`, dead code, magic values and unnecessary comments. Explain non-obvious decisions, not obvious syntax.
- Use design tokens and shared primitives; avoid repeated inline styles. Avoid premature abstractions and excessive dependencies.
- Validate external inputs if any form is approved. Never expose secrets in client code, `NEXT_PUBLIC_*` variables or Git. Use least-privilege access and approved external services.
- Do not fabricate test results, silently skip failing tests or disable lint/type checks to pass CI.
- Use feature branches, small reviewable pull requests and Conventional Commits (e.g. `feat(navigation): implement responsive header`). Include requirement IDs, screenshots, testing evidence and known limitations in PR descriptions.

## 8. Implementation milestones

| Milestone | Work | Exit gate |
|---|---|---|
| M1 Discovery | Audit reference, inventory content, identify unknowns | Route map and scope recorded |
| M2 Foundation | Initialise Next.js, lint, formatting, CI, tokens, shared layout | Build and checks pass |
| M3 Core pages | Implement homepage, products and services using approved content | Page parity review |
| M4 Remaining pages | Logistics, references, contact and all verified remaining routes | All baseline journeys work |
| M5 Enhancement | Responsive layouts, asset optimisation, accessibility and metadata | Responsive and visual checks pass |
| M6 QA | Unit, component, E2E, manual parity and static-host checks | Test report and known issues recorded |
| M7 Review | Deploy preview, provide README, collect feedback | Client approval before production |

## 9. Test plan

Maintain executable tests in `tests/` and traceability in `docs/test-cases.md`. Each manual test records ID, requirement, preconditions, steps, expected result, actual result, status and evidence. Initial status is Not Run.

| Test ID | Requirement | Scenario | Expected result |
|---|---|---|---|
| TC-01 | AM-01 | Visit every verified route and refresh | Correct page, no 404 |
| TC-02 | AM-01, AM-10 | Use desktop dropdown and mobile menu with keyboard | Correct links, focus and dismissal |
| TC-03 | AM-02, AM-03 | Compare pages against approved content inventory | Correct branding and content parity |
| TC-04 | AM-04 | Browse every product category | Correct approved products and labels |
| TC-05 | AM-05 | Test 320/375/768/1024/1440 px widths | No unintended overflow or clipped controls |
| TC-06 | AM-06 | Inspect images and network failures | Correct proportions, alt text, no broken assets |
| TC-07 | AM-07 | Test contact links and form if applicable | Valid links; accurate validation and delivery status |
| TC-08 | AM-08 | Serve exported output and navigate directly | Static routes and assets load correctly |
| TC-09 | AM-09 | Run lint, typecheck, unit tests and build | All required checks pass |
| TC-10 | AM-10 | Keyboard and automated accessibility checks | No blocking accessibility defects |
| TC-11 | AM-08 | Test Chromium, Firefox and WebKit | Core journeys work across browsers |
| TC-12 | AM-05, AM-06 | Lighthouse and visual comparison | Results documented; regressions investigated |

Unit-test meaningful data helpers and validation; component-test interactive navigation; E2E-test primary journeys. Avoid tests that only assert implementation details. Use screenshots for visual comparison; review differences manually. Never report tests as passed until executed.

## 10. CI and definition of done

Provide npm scripts for `lint`, `format:check`, `typecheck`, `test`, `test:e2e` and `build`. CI should install with `npm ci`, run checks, build, and run browser tests against the exported site. Document exact commands in README. A requirement is done only when its acceptance criteria are satisfied, relevant tests pass, docs are updated, review is complete and no unresolved blocking defects remain. Report any unexecuted checks explicitly.

## 11. Deployment and handover

Phase 1: deploy a review build from GitHub to Vercel on a plan that permits the intended use, or an eligible static-host alternative such as Cloudflare Pages. Keep preview access restricted where appropriate; do not expose unapproved company information. Verify HTTPS, direct route access, assets and mobile behaviour. Share preview URL, repository access, test report and limitations.

Phase 2 (after approval): confirm company-owned Hostinger account, available hosting plan, approved domain and email addresses. Register domain only with authorisation. Upload the contents of `out/` to the new site's document root, not the old website. Configure DNS, HTTPS, redirects and production metadata. Configure email hosting with provider-supplied MX, SPF, DKIM and DMARC records. Preserve unrelated DNS records and verify incoming/outgoing mail. Document backup and rollback procedures. If a contact form needs runtime processing, use an approved external endpoint or revise the hosting architecture; do not add a Next.js API route to a static export.

## 12. Open decisions and risks

- Exact source sitemap and functionality require a fresh browser audit.
- Written exact-clone instruction takes precedence over unapproved redesigns; verbal enhancements are limited to quality improvements until confirmed.
- Confirm new-company details, asset rights, language requirements, contact form delivery and final domain/email budget.
- Existing Hostinger plan, access and domain availability are not confirmed.
- No actual implementation, deployment or tests have been performed by this plan.
