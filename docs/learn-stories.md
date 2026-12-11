# African Intelligence: Learn — how the stories are built

- **Landing page** `/learn`: an interactive map of Tanzania. Stories and ideas are listed in `src/data/learn/stories.ts` (pin position, summary, links). Map: `src/data/learn/tanzania-map.json` (`node scripts/build-story-map.mjs <natural-earth-folder> tanzania`).
- **Story pages** (full screen, tap to advance) share one player and one stylesheet:
  - Player: `src/scripts/story.ts` (camera, layers, moving icons, sound, language switch, and the hands-on moments: border, radio, lukaya, maji, uproot, scorch, reveal, gather, question; each runs only if its markup is on the page).
  - Styles: `src/styles/story.css` (loaded by `src/layouts/StoryLayout.astro`).
- **Kagera War** `/learn/kagera-war`: words in `src/data/learn/kagera-story.ts`, sources in `src/data/learn/kagera-war.ts`, map from `scripts/build-kagera-story-map.mjs`. Guide: `/learn/kagera-war/go-deeper`.
- **Maji Maji War** `/learn/maji-maji-war`: words in `src/data/learn/maji-maji-story.ts`, sources and guide content in `src/data/learn/maji-maji.ts`, map from `scripts/build-story-map.mjs ... majimaji`. Guide: `/learn/maji-maji-war/go-deeper`.
- **Arusha Declaration** `/learn/arusha-declaration`: words in `src/data/learn/arusha-story.ts`, sources and guide content in `src/data/learn/arusha.ts`, map from `scripts/build-story-map.mjs ... arusha`. Quotations come from the Declaration's English text (TANU 1967). Guide: `/learn/arusha-declaration/go-deeper`.
- **Generic hands-on moments** a new story can reuse without new code: `data-reveal="any|all"` (buttons that reveal answers) and `data-gather-range` (a slider that moves markers from `data-a` to `data-b`).
- **Check sources**: `node scripts/verify-learn-sources.mjs <story file> <bibliography file>`. Every `src` must match a bibliography key.
- **Status**: first editions from Wikipedia (revisions named on each guide page) and the works they cite. Historian review and a Kiswahili check by a native speaker are still to do; the pages say so.
