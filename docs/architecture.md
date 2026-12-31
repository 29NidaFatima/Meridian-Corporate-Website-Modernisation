# Architecture

Next.js App Router generates a directory per URL. The root layout owns branding, navigation, footer and preview metadata. `(details)` shares the Back link without changing the four source paths. Each page defines its title and description. Server components produce the page content at build time. Navigation, Gallery and BackToTop are client components; product disclosures use native details/summary.

`src/data/navigation.ts` defines menu destinations and active states. `catalogue.json` and `specialities.json` contain ordered title/items groups. `cleaning.json` and `principles.json` preserve paragraph order. `company.json` stores the inherited profile, management, sourcing and logistics copy. Contact centralizes the review channels. Clients renders both logo layouts; Scroller provides the client-side controls for the native scroll strip. TypeScript infers JSON structures at import. Short page-specific copy stays in page components. Compare changes to approved inventory, preserve repeated list entries, update test expectations with evidence, rebuild and inspect the export.

All rendered images come from local files. Next's runtime optimizer is disabled. Keep corresponding `-800.webp` versions with wide images. No CMS, runtime API, cookies, analytics, database, third-party embeds or form submission.
