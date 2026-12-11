# African Intelligence: Learn — The Kagera War (1978–1979)

Pages: `/learn` (section landing) and `/learn/kagera-war` (the lesson). Linked from the What We Do menu, the What We Do page and the homepage (African Intelligence band).

## Where things live
- Content: `src/data/learn/kagera-war.ts`. Every point has a `src` naming the published work, keyed to `bibliography` in the same file.
- Map: `src/data/learn/kagera-map.json`, built from Natural Earth (public domain) by `scripts/build-kagera-map.mjs <folder of Natural Earth GeoJSON>`.
- Page: `src/pages/learn/kagera-war.astro`; interactions: `src/scripts/learn-page.ts` (map stepper with zoom, filters, quiz) plus the shared `src/scripts/report-page.ts` (tabs, section nav, share, citation copy).

## Method and status
- First edition summarises the English Wikipedia article “Uganda–Tanzania War”, revision 1388384216 (read 11 December 2026), and carries the works that article cites for each point. Wording is Native Media’s.
- Contested points are marked “Sources differ”. Interpretations are attributed to named writers.
- **Not yet done:** checking each point against the original books. The page says a historian review is in progress; remove that label only after the review.

## Checks
- `node scripts/verify-learn-sources.mjs src/data/learn/kagera-war.ts` — every citation must match a bibliography entry.
- `npx astro check` and `npx astro build`.
