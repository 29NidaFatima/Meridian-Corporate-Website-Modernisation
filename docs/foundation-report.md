# Historical foundation validation — 31 December 2026

This record predates the inherited content review. Evidence files have been refreshed for the [current report](test-report.md).

Local macOS ARM64, Node 20.20.2, npm 10.8.2. Review build only. **Overall: partial.** Firefox, content sign-off and hosted verification remain open.

## Milestones

| Step | AM          | Changed files and actual checks                                                                                                                                                                                                    |
| ---- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| M1   | 01–07       | `content-inventory.md`, `source-evidence.md`: checked eight public routes (all 200), mobile home navigation, Contact Us and seven expanded panels. No verified form.                                                               |
| M2   | 01,02,09,10 | `package*.json`, framework and tool configs, CI, `src/app/layout.tsx`, `globals.css`, `Navigation.tsx`, navigation data and tests. Fixed Next link lint issue and jsdom matchMedia error. Build, lint and two Vitest tests passed. |
| M3   | 03,04,06    | Root, overview, `(details)` pages, `Gallery`, `Media`, local JSON and WebPs. Six routes exported; lint passed. Exact comparison against seven expanded source lists matched all 650 lines. Corporate copy pending.                 |
| M4   | 01,03,07,08 | Logistics, references, not-found and `tests/e2e/site.spec.ts`. Eight site routes built; lint, typecheck, two Vitest and ten initial Chromium checks passed. Contact, fleet and client evidence unavailable.                        |
| M5   | 05,06,10    | Navigation, responsive media, homepage, icon, `BackToTop`, layout. Corrected 1024px label wrap and favicon 404; changed initial gallery loading. Build, lint and Vitest passed.                                                    |
| M6   | 01–10       | Browser journeys, test cases, report and evidence. Final Chromium and WebKit run: 22 passed. Firefox blocked at startup. Prettier, ESLint, typecheck and npm audit passed (zero reported vulnerabilities).                         |
| M7   | 08,09       | README, architecture, decisions, design, deployment. Static preview served on loopback. No Git remote, hosted CI run, external URL, publication or client approval.                                                                |

## Results by test case

- TC-01/02/04/05: passed in Chromium and WebKit. All eight direct loads and refreshes, four detail return journeys, mobile navigation, seven category counts, keyboard dismissal and scroll width at 320/375/768/1024/1440px. macOS WebKit uses Option+Tab for link traversal; confirmed focus directly and retained the same assertion across engines.
- TC-03: partial. Branding and section order reviewed. Placeholders and withheld sections documented in decisions.md prevent final parity.
- TC-06: image loading and gallery switch passed. Visual spot checks only; original artwork and rights pending.
- TC-07: contact anchor passed. Live contact links and delivery untested pending verified details; no form implemented.
- TC-08: local static serving passed. Protected HTTPS preview untested.
- TC-09: local checks passed except the full browser suite. ESLint 9 is deprecated; current React lint plugin declares compatibility through v9. Revisit with the next compatible toolchain update.
- TC-10: no violations from configured axe tags on eight desktop pages in either completed browser. Keyboard checks passed. Full assistive technology review outstanding.
- TC-11: partial. Initial run started before WebKit was installed; rerun succeeded after installation and the macOS keyboard adjustment. Firefox 162 exited with “Could not find profile folder” before page creation. Alternate temporary and persistent profiles and a second Firefox build also failed. All projects remain enabled. Rerun in Linux CI before sign-off.
- TC-12: [desktop](evidence/home1024.webp), [mobile](evidence/home375.webp), [list](evidence/product-list1440.webp), [specialities](evidence/speciality-chemical1440.webp). Mobile Lighthouse on local static output:

| Page                                              | Performance | Accessibility | Best practices | SEO |   LCP | CLS |
| ------------------------------------------------- | ----------: | ------------: | -------------: | --: | ----: | --: |
| [Home](evidence/final-lighthouse.json)            |          97 |           100 |            100 |  63 | 2.7 s |   0 |
| [Product list](evidence/products-lighthouse.json) |          97 |           100 |            100 |  63 | 2.5 s |   0 |

SEO reflects intentional noindex. Home lab LCP exceeded the 2.5 s target. No field data or INP measurement. Repeat after approved media and production hosting.
