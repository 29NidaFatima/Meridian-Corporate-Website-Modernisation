# Image quality, performance and carousel enhancements

Private review branch: `feat/image-quality-carousel`, branched from `feat/phase-one` at `6cd7efe`. Existing routes, copy, ordering, colours, review labels and provisional client details are unchanged. This work does not deploy the site, register a domain, configure a mailbox or merge into the previous branch.

## Image enhancement and derivatives

All 23 site images (hero, banners, photographs, illustrations and the Apex logo) and all 19 distinct client marks were processed offline. The neural upscaler was OpenCV `dnn_superres` with the pretrained [FSRCNN ×2 model](https://raw.githubusercontent.com/Saafke/FSRCNN_Tensorflow/master/models/FSRCNN_x2.pb). Raster artwork was upscaled once (twice for very small client marks) and blended with a Lanczos-scaled copy (65% neural / 35% Lanczos for site images, 55–60% neural for marks) to retain original colours, proportions and photographic detail without generative repainting. Vector marks remain SVG. The upscaler, model and temporary Python libraries are development-only and are not shipped or required at runtime.

- `src/data/images.json` records each enhanced master width/height and available widths. Masters preserve the original aspect ratios. Each image has an optimised base WebP plus AVIF and WebP derivatives at 160–2560px, depending on the display slot (for example `slider1a` through 2560px, content photographs through 900–1200px, and the logo through 640px).
- `src/components/ResponsiveImage.tsx` emits `<picture>` with AVIF and WebP `srcset`/`sizes`, explicit dimensions and a WebP fallback. Hero, banner and top-of-page logistics gallery images are eager with high fetch priority; below-the-fold photographs, illustrations and footer branding are lazy with async decoding. The header logo is eager at 128px CSS size.
- Client marks in `src/data/client-logos.json` are 480px-max WebP/AVIF assets (320px/480px responsive candidates where wider than 320px), or original SVG. All grid and strip marks are lazy. 13 marks were replaced from official sources; 6 were retained and upscaled where no matching official artwork could be verified (see below).
- The Product List flask is the exact 21×25 PNG from the reference (`https://sehammunshi.com/wp-content/uploads/2024/02/camical5.png`), stored at `public/images/flask.png`. `li.product-item` renders it at 15px × 18px, 4px from the top/left, with 25px left padding and no repeat, matching the reference list treatment across all 650 entries.

### Client mark sources and decisions

Sources retrieved 31 December 2026. Every replacement was visually checked against the source mark and kept in its original brand colours/proportions. All marks remain subject to client permission and approval.

| ID  | Client           | Treatment                               | Source / reason                                                                                                                                                                            |
| --- | ---------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | NOMAC            | Retained and upscaled                   | `nomac.com` returned an expired-certificate/redirected page; no matching official NOMAC mark was verified.                                                                                 |
| 2   | Doosan           | Replaced, 4× enhanced                   | [Doosan logo-blue.png](https://www.doosanenerbility.com/images/common/logo-blue.png)                                                                                                       |
| 3   | ALUPCO           | Replaced with SVG                       | [ALUPCO official SVG](https://alupco.com/wp-content/uploads/2025/05/alupco_logo-50.svg) (current official 50-year lockup).                                                                 |
| 4   | Almarai          | Replaced, 4× enhanced                   | [Almarai official brand PNG](<https://almmedia.almarai.com/Brands/logo_Almarai8102022104604AM-(1)12112023100520AM.png>)                                                                    |
| 5   | Rainbow          | Replaced, 4× enhanced                   | [Rainbow official logo](https://www.rainbowmilk.com/logos/rainbow_logo_en.png)                                                                                                             |
| 6   | Cortina          | Retained and upscaled                   | `cortinaicecream.com` uses a different red/blue identity; no matching official version of the source mark was verified.                                                                    |
| 7   | FrieslandCampina | Replaced with SVG                       | [FrieslandCampina official SVG](https://www.frieslandcampina.com/images/spa/logo-fc-full.svg)                                                                                              |
| 8   | Gulfmaid         | Replaced with original-resolution asset | [Gulfmaid official asset](https://static.wixstatic.com/media/6caeeb_a663ff739550472e92024fd05f072d04~mv2.jpg), resized and optimised.                                                      |
| 9   | Afia             | Replaced, 4× enhanced                   | [Savola Foods Afia logo](https://savola.blob.core.windows.net/website/images/default-source/artboards/afia-logo-tmb-thumb200.tmb-thumb200.jpg?sfvrsn=72c1a3d7_2)                           |
| 10  | Radwa Chicken    | Retained and upscaled                   | `radwachicken.com` shows a redesigned green/white identity; no matching official version of the source mark was verified.                                                                  |
| 11  | Aloyoun Water    | Replaced, 4× enhanced                   | [Al Oyoun official wordmark](https://www.aloyoun.com.sa/sites/default/files/Image%201_7.png) (replaces the bottle/billboard crop with the official brand mark).                            |
| 12  | Alsorayai Group  | Retained and upscaled                   | The official-site logo reference returned 404 during retrieval; no reliable replacement was verified.                                                                                      |
| 13  | Jamjoom Pharma   | Replaced, 2× enhanced                   | [Jamjoom Pharma official blue logo](https://www.jamjoompharma.com/wp-content/uploads/2024/11/blue-jamjoom.png)                                                                             |
| 14  | Patchi           | Retained and upscaled                   | `patchi.com` returned HTTP 403 to automated retrieval; no replacement was verified.                                                                                                        |
| 15  | UCIC             | Replaced, 4× enhanced                   | [UCIC official icon](https://www.ucic.com.sa/assets/icons/logo.png)                                                                                                                        |
| 16  | Goody            | Replaced, 4× enhanced                   | [Goody official brand logo](https://goodyco.com/Brands/229/image-thumb__229__commonThumbnail/goody-logo_1.266fb530.png) (green-oval Goody mark, not the newer GoodyCo corporate wordmark). |
| 17  | SAWACO           | Replaced; emblem cropped                | [SAWACO official lockup](https://www.sawaco.com/assets/img/logo-lockup.png); the left 512×512 circular emblem was cropped to preserve the source site’s mark.                              |
| 18  | BRC              | Replaced, 4× enhanced                   | [BRC official logo](https://www.brc.com.sa/images/logo.png) (current mark includes “Group of Companies”).                                                                                  |
| 19  | WESCO            | Retained and upscaled                   | No resolvable official WESCO site/logo was verified.                                                                                                                                       |

## Automatic client carousel

`src/components/Scroller.tsx` renders native horizontal scrolling with a second `aria-hidden` copy of the eight marks for a seamless loop, and advances the viewport with a lightweight `requestAnimationFrame` loop (about 40px/s). Visible arrow buttons and the visible Pause/Play bar are omitted for a cleaner presentation. It pauses on pointer hover, while the strip or control has keyboard focus, via a focus-revealed (`sr-only focus:not-sr-only`) Pause/Play button, when scrolled out of view (IntersectionObserver), and whenever `prefers-reduced-motion: reduce` is active. With reduced motion the animation never starts and the Pause control is disabled with an explanatory label. The accessible list exposes exactly eight marks; duplicated marks are hidden from assistive technology. No carousel library was added.

## Product List flask icons

The authentic reference flask artwork is applied with `.product-item` in `globals.css`. Tests verify all 650 product rows, the 15px × 18px background size, 25px left padding, single no-repeat rendering and the original 21×25 PNG dimensions.

## Before/after evidence

Measurements were taken against the same local static server and production build on 31 December 2026, before changes on clean `feat/phase-one` and after the final rebuild. Image bytes are the decoded/encoded image resources fetched for each route at 375px (DPR 2) and 1440px (DPR 1), with every image forced to load so below-the-fold lazy content is included. Raw summaries: [before](evidence/image-quality-before.json) and [after](evidence/image-quality-after.json).

| Route                                  | Image bytes before 375 / 1440 | Image bytes after 375 / 1440 | Change 375 / 1440 |
| -------------------------------------- | ----------------------------: | ---------------------------: | ----------------: |
| `/`                                    |                  257 / 287 KB |                 130 / 101 KB |       −49% / −65% |
| `/product-list/`                       |                   73 / 129 KB |                   31 / 62 KB |       −58% / −52% |
| `/references/`                         |                  128 / 245 KB |                 125 / 158 KB |        −2% / −36% |
| `/logistics-and-warehouse/`            |                  153 / 245 KB |                   78 / 85 KB |       −49% / −65% |
| `/bulk-chemical/`                      |                   78 / 198 KB |                   33 / 67 KB |       −58% / −66% |
| `/speciality-chemical/`                |                    44 / 71 KB |                   15 / 21 KB |       −66% / −70% |
| `/product-and-services/`               |                   74 / 133 KB |                   35 / 49 KB |       −53% / −63% |
| `/cleaning-and-disinfection-services/` |                  116 / 172 KB |                   66 / 82 KB |       −43% / −52% |

Mobile Lighthouse 12.8.2 (headless Chromium, local preview; SEO remains limited by intentional review `noindex`):

| Page         | Performance before → after | Accessibility | Best practices | SEO | LCP before → after | CLS | Total bytes before → after |
| ------------ | -------------------------- | ------------: | -------------: | --: | ------------------ | --: | -------------------------- |
| Home `/`     | 96 → 98                    |           100 |            100 |  63 | 2.8 s → 2.5 s      |   0 | 423 → 270 KB               |
| Product List | 97 → 98                    |           100 |            100 |  63 | 2.5 s → 2.4 s      |   0 | 265 → 222 KB               |
| References   | 97 → 96                    |           100 |            100 |  63 | 2.7 s → 2.8 s      |   0 | 312 → 307 KB               |

Local Lighthouse scores vary by a few points between runs; the references change is within run-to-run noise while measured image bytes and total transfer both fell. Above-the-fold presentation is unchanged and below-the-fold loading is lighter. Current captures: [client strip](evidence/image-quality-client-strip.png), [references](evidence/image-quality-references.png) and [product-list flask icons](evidence/image-quality-product-list-flasks.png).

## Validation and limitations

- `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test` (4 files, 5 tests, including manifest/asset integrity), `npm run build` and Playwright Chromium + WebKit (16 tests per engine, 32 total) pass locally.
- New browser checks cover automatic movement, hover pause, keyboard-focus pause, Pause/Play, reduced-motion static mode with manual controls, responsive AVIF/WebP sources, lazy loading, SVG client marks, all 650 slugs, flask appearance/dimensions and the original flask asset.
- Local macOS Firefox remains affected by the pre-existing Playwright profile-folder startup issue; [GitHub Actions run 52951064916](https://github.com/29NidaFatima/Meridian-Corporate-Website-Modernisation/actions/runs/52951064916) passed all 48 Playwright tests across Chromium, Firefox and WebKit for revision `2026d86`.
- The high-resolution marks are clearer but cannot make unresolved identity/permission questions disappear. Client approval is still required for every mark, especially the six retained marks and any official redesign whose layout differs from the inherited snapshot.
