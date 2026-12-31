# Apex Meridian

Eight static pages rebranded for private review. The [inventory](docs/content-inventory.md) maps the reference to the build. See [client approvals](docs/client-approvals.md) before publishing. Keep this repository private: inherited claims, names, numbers and imagery remain provisional. No environment variables are required for the default review build. Optional public contact-email configuration is documented in [email configuration](docs/email-configuration.md).

Use Node 22 LTS (CI) and npm. Local validation used Node 20.20.2 and npm 10.8.2.

```sh
npm ci
npx playwright install chromium firefox webkit
npm run dev
```

Open http://localhost:3000. Stop dev before validating:

```sh
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
npm run preview
```

Playwright launches its own static server. Leave port 4173 free until the preview step, then open http://127.0.0.1:4173. Rebuild after edits. The distributable directory is `out/`. Never upload the entire project.

See [architecture](docs/architecture.md), [design](docs/design-guidelines.md), [image and carousel improvements](docs/image-performance.md), [decisions](docs/decisions.md), [test cases](docs/test-cases.md), [results](docs/test-report.md) and [deployment](docs/deployment.md).
