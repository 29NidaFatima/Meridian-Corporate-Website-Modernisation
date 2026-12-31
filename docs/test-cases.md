# Acceptance checks

Precondition: install dependencies and browser binaries, build, then run the README suite against the exported site. For manual review use the local preview and inventory. Actual outcomes and evidence by ID are in [test-report.md](test-report.md). TC-01 requires an initial 200. A refresh may revalidate cached HTML with 304; the URL and heading must remain unchanged.

| ID    | AM       | Steps                                                                                | Expected                                                                       |
| ----- | -------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| TC-01 | 01       | Open and reload all eight paths                                                      | 200, single h1, no page errors                                                 |
| TC-02 | 01,10    | Open menu at 375px; operate desktop disclosure with Enter, Tab and Escape            | Product links reachable; focus returns                                         |
| TC-03 | 02,03    | Compare source evidence, staff list, titles and branding                             | Apex brand, four inherited names and review label                              |
| TC-04 | 04       | Follow four product links, return via Back; expand all seven groups                  | Correct routes, counts and ordered names                                       |
| TC-05 | 05       | Resize each page through the five design widths                                      | No horizontal overflow or broken labels                                        |
| TC-06 | 06       | Scroll through pictures and change gallery slide                                     | Images decode, ratios intact, appropriate alternatives                         |
| TC-07 | 07       | Follow Contact Us and inspect contact actions                                        | Three phone links, proposed address and no live mailbox action                 |
| TC-08 | 08       | Serve export; repeat on protected HTTPS host                                         | Deep links work locally and remotely                                           |
| TC-09 | 09       | Run README checks                                                                    | Successful exits, reproducible build                                           |
| TC-10 | 10       | Scan pages with axe and exercise keyboard controls                                   | No flagged violations or focus traps                                           |
| TC-11 | 08       | Run Playwright projects                                                              | All three engines complete core journeys                                       |
| TC-12 | 05,06    | Compare captures and run mobile Lighthouse on home and list                          | Recognisable layout, scores ≥90 where feasible                                 |
| TC-13 | 01,03,06 | Inspect mobile logo strip, count logos on References and change warehouse slide      | Eight strip logos without visible controls, 20 grid positions, working gallery |
| TC-14 | 04       | Run catalogue unit comparison against source-evidence.md                             | All seven headings and 650 lines match in order                                |
| TC-15 | 06,10    | Wait on client strip; hover, focus, use focus-revealed Pause/Play and reduced motion | Continuous loop, accessible pause states and static reduced-motion fallback    |
| TC-16 | 06       | Inspect AVIF/WebP sources and loading flags; open Product List and expand a group    | Responsive lazy images; 650 rows with authentic flask icon                     |
| TC-17 | 05,10    | Hover navbar, footer, phone and contact links across routes                          | No text underline; colour transitions retained                                 |
