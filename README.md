# Apex Meridian Co. Ltd — Corporate Website

The Apex Meridian website helps customers explore industrial chemicals, find products by name or industry, and learn about water tank cleaning, logistics and warehousing. It includes **eight pages** and a searchable catalogue of **650 entries across seven industries**.

The site uses Next.js 16, React 19, TypeScript and Tailwind CSS 4. Next.js generates static files in `out/`. Catalogue search and filtering run in the browser, so the deployed site needs no database or Node.js server.

> **Review status:** Keep this repository private while the company approves the content, contact details and imagery. The site currently asks search engines not to index it. This setting does not restrict access to a public URL.

## Run the site locally

Use **Node.js 22** and **npm** to match the GitHub Actions environment. Open a terminal in the project folder containing `package.json`, then run:

```sh
npm ci
npm run dev
```

`npm ci` installs the versions recorded in `package-lock.json`. Open [localhost:3000](http://localhost:3000) or the URL printed in the terminal. Save a source file to see the page update. Press `Ctrl+C` to stop the server.

**No environment variables are required.** To try the catalogue, open [Product List](http://localhost:3000/product-list/), search for `Caustic Soda`, select **Water Treatment Chemicals**, then choose **Clear filters** to restore the full list.

## Pages and navigation

| Page                             | URL                                    | What visitors can do                                                          |
| -------------------------------- | -------------------------------------- | ----------------------------------------------------------------------------- |
| About Us                         | `/`                                    | Learn about the company, management team and values, and browse client logos. |
| Product & Services               | `/product-and-services/`               | Choose a service or open the product catalogue.                               |
| Bulk Chemical                    | `/bulk-chemical/`                      | Read about basic inorganic and organic chemicals.                             |
| Speciality Chemical              | `/speciality-chemical/`                | Explore chemicals and services by application.                                |
| Cleaning & Disinfection Services | `/cleaning-and-disinfection-services/` | Compare underground and overhead tanks and identify signs of contamination.   |
| Product List                     | `/product-list/`                       | Search by product name, filter by industry and expand product groups.         |
| Logistics & Warehouse            | `/logistics-and-warehouse/`            | Browse transport and warehouse images and read about delivery and storage.    |
| References                       | `/references/`                         | View the client reference gallery.                                            |

The four product and service detail pages share a layout in [`src/app/(details)/`](<src/app/(details)/>). The parentheses group related files without adding `details` to the public URLs.

## Update the website

Most copy lives in [`src/data/`](src/data/). Edit the source files below and check the affected page locally. A new build replaces generated files in `out/`.

| To change…                                               | Edit                                              |
| -------------------------------------------------------- | ------------------------------------------------- |
| Company profile, management, accreditation and logistics | [`company.json`](src/data/company.json)           |
| Vision, mission, values and integrity                    | [`principles.json`](src/data/principles.json)     |
| Product names and industry groups                        | [`catalogue.json`](src/data/catalogue.json)       |
| Speciality chemical groups                               | [`specialities.json`](src/data/specialities.json) |
| Cleaning advice, warning signs and tank descriptions     | [`cleaning.json`](src/data/cleaning.json)         |
| Navigation labels and links                              | [`navigation.ts`](src/data/navigation.ts)         |
| Shared header, footer and site metadata                  | [`layout.tsx`](src/app/layout.tsx)                |
| Brand colours, typography and shared styles              | [`globals.css`](src/app/globals.css)              |
| Phone numbers and postal address                         | [`Contact.tsx`](src/components/Contact.tsx)       |

### Edit the product catalogue

Each group in `catalogue.json` has a `title` and an `items` list. The page displays products in file order. To add an entry, place its name in the correct group, save the file and search for the new name on the Product List page.

The [catalogue tests](tests/unit/catalogue.test.ts) check group names, order and counts to catch accidental omissions. When an approved change affects these totals, update the expected counts in the unit and [browser tests](tests/e2e/site.spec.ts). If `docs/source-evidence.md` exists locally, the unit tests also compare the catalogue with that record.

### Replace images and client logos

- **Photos and banners:** Find the image name and required widths in [`images.json`](src/data/images.json). Replace the corresponding files in [`public/images/`](public/images/). The build expects these sizes to exist already.
- **File names:** For example, `slider1a` uses `slider1a-640.avif` and `slider1a-640.webp` at 640 pixels. At full width it uses `slider1a-2560.avif` and `slider1a.webp`. Update the dimensions in the JSON file if the aspect ratio changes.
- **Illustrations:** [ResponsiveImage](src/components/ResponsiveImage.tsx) prefers SVG for the values, integrity, cleaning and handshake graphics. Update the SVG as well as its raster fallbacks.
- **Client logos:** Store files in [`public/images/clients/`](public/images/clients/). Update [`client-logos.json`](src/data/client-logos.json) for file names and dimensions, and [`Clients.tsx`](src/components/Clients.tsx) for names and display order.

Check images on a narrow screen and a desktop. Review the crop, small text and alternative text. The site preloads hero images and loads lower-page images as visitors approach them.

## Configure email and WhatsApp

To enable approved contact details, copy the example file and edit the local copy:

```sh
cp .env.example .env.local
```

| Variable          | When blank                                               | When configured                                                                                                                          |
| ----------------- | -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `CONTACT_EMAIL`   | Shows `info@apexmeridian.com (proposed)` as plain text.  | A single valid email address enables clickable email links in the header and footer.                                                     |
| `WHATSAPP_NUMBER` | **Share via WhatsApp** lets visitors choose a recipient. | Opens a direct chat with the business. Use 7–15 international digits, including the country code, without `+`, spaces or a leading zero. |

Restart the development server after changing `.env.local`. For a deployed site, rebuild and redeploy. These values appear in the public site, so use approved business details only. Keep `.env.local`, passwords and API keys out of Git.

## Check changes before pushing

Run the same checks as the [GitHub Actions workflow](.github/workflows/ci.yml):

```sh
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
```

These commands check formatting, lint rules and TypeScript, run Vitest unit and component tests, then build the static site.

### Preview the production build

After `npm run build`, run `npm run preview` and open [127.0.0.1:4173](http://127.0.0.1:4173). This serves the exported files. Rebuild after editing the source to refresh the preview.

### Run browser tests

Stop the preview server first. Playwright starts its own preview on port `4173`. Install the browsers on first use, then run the tests against a fresh build:

```sh
npx playwright install chromium firefox webkit
npm run build
npm run test:e2e
```

For a quicker Chromium-only run, use `npm run test:e2e -- --project=chromium`. The browser tests cover navigation, search, galleries, responsive layouts and accessibility. The review-content test expects `CONTACT_EMAIL` to be blank when building.

GitHub Actions runs the standard checks on pushes and pull requests. To include browser tests, select **Actions → Validate static site → Run workflow** in GitHub.

## Deploy to static hosting

1. Confirm the company has approved the contact details, client logos and photography. The logistics page currently labels the tanker branding as a review mockup and fleet ownership as unverified.
2. Review the `robots` setting in [`src/app/layout.tsx`](src/app/layout.tsx) before enabling search indexing. The browser tests currently check for `noindex`.
3. Set the approved contact variables in the build environment and run `npm run build`.
4. Publish **only the contents of `out/`** at the website root. If the host asks for a publish directory, enter `out`. Keep the `_next/` and `images/` folders intact.
5. Open the homepage, refresh `/product-list/` directly, and verify the filters, images and contact links on mobile and desktop.

If a nested page returns **404** on refresh, check that the host serves each directory’s `index.html`. For example, `/product-list/` should serve `out/product-list/index.html`. The [Next.js configuration](next.config.ts) enables trailing slashes for this layout.
