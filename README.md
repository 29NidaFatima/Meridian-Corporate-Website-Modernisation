# Apex Meridian

Static corporate website built with Next.js (`output: "export"`). Keep this repository private while content, contact details, and imagery are finalized.

No environment variables are required for the default build. To activate a public clickable `mailto:` link in the header and footer, copy `.env.example` to `.env.local` and set `CONTACT_EMAIL` to an approved address before running `npm run build`.

Use Node 22 LTS (CI) and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Before pushing changes, run:

```sh
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
```

For browser end-to-end verification (also available manually in GitHub Actions via `workflow_dispatch`):

```sh
npx playwright install chromium firefox webkit
npm run test:e2e
```

The static deployable output is generated in `out/`. Do not upload the full repository to static hosting.
