/**
 * African Intelligence: Learn — Two railways: the old line and the new: sources, evidence register and the "Go deeper" guide.
 * Story words: src/data/learn/sgr-story.ts. Check citations:
 *   node scripts/verify-learn-sources.mjs src/data/learn/sgr-story.ts src/data/learn/sgr.ts
 *   node scripts/verify-learn-sources.mjs src/data/learn/sgr.ts
 * DATA RULE (Gideon, 15 Dec 2026): figures about the new standard gauge railway (SGR) come only from Tanzania Railways Corporation's
 * own website (trc.co.tz), read 15 December 2026. No passenger numbers, travel times, progress percentages or costs, which TRC's site
 * does not give. TRC's pages disagree with themselves in places (see `trcProblems`); those figures are not used.
 * THE 3D MAP: terrain from AWS Terrain Tiles (Mapzen; sources include NASA SRTM), built with scripts/build-terrain.mjs:
 *   region.bin: lon 28.5..41.5, lat −12.5..−0.5, z8, step 0.02°; corridor.bin: lon 34.9..39.7, lat −7.8..−5.4, z10, step 0.005°;
 *   close-ups dar.bin, moro.bin, dodoma.bin: z12, step 0.0005° (see the story page for their bounds).
 * Colour: Sentinel-2 cloudless 2016 by EOX (scripts/build-s2.mjs; CC BY 4.0). Railway lines and stations: OpenStreetMap (ODbL), in
 * src/data/learn/sgr-routes.ts. Models made in Blender by scripts/sgr-models.py (train and Dar station after photos; the rest generic).
 */

export const meta = {
  title: 'Two railways: the old line and the new',
  articles: [
    { title: 'Central Line (Tanzania)', revision: '1368436338', url: 'https://en.wikipedia.org/w/index.php?title=Central_Line_(Tanzania)&oldid=1368436338' },
    { title: 'Tanzania Standard Gauge Railway', revision: '1389827012', url: 'https://en.wikipedia.org/w/index.php?title=Tanzania_Standard_Gauge_Railway&oldid=1389827012' },
  ],
  read: '15 December 2026',
};

/** Evidence register: every key claim in the story, with its tag. */
export const evidence: { claim: string; tag: 'recorded' | 'official' | 'illustrative'; note: string; src: string }[] = [
  { claim: 'Before the railway, caravans carried goods on foot from the coast to Tabora and Lake Tanganyika', tag: 'recorded', note: 'The Central Line later followed a centuries-old caravan route to Tabora. The caravan road on the map is a sketch.', src: 'Central Line (Tanzania) (Wikipedia)' },
  { claim: 'A German company, the Ostafrikanische Eisenbahngesellschaft (East African Railway Company), began the Central Line in 1905', tag: 'recorded', note: 'In German it was called the Mittellandbahn or Tanganjikabahn.', src: 'Central Line (Tanzania) (Wikipedia)' },
  { claim: 'The Central Line was built to metre gauge (1,000 mm)', tag: 'recorded', note: '', src: 'Central Line (Tanzania) (Wikipedia)' },
  { claim: 'The railhead reached the Morogoro area in 1907 and Kilosa in 1909', tag: 'recorded', note: 'The article gives no source for these two dates, and one other account says 1908 for Morogoro. They appear only on the slider. To be checked against a railway history.', src: 'Central Line (Tanzania) (Wikipedia)' },
  { claim: 'The line reached Kigoma, on Lake Tanganyika, in 1914, just before the First World War', tag: 'recorded', note: 'At about kilometre 1,252 from Dar es Salaam.', src: 'Central Line (Tanzania) (Wikipedia)' },
  { claim: 'A branch from Tabora to Mwanza was built from 1923 to 1928', tag: 'recorded', note: 'Under British rule.', src: 'Central Line (Tanzania) (Wikipedia)' },
  { claim: 'The metre-gauge Central Line still runs today', tag: 'recorded', note: 'Its first phase of upgrading, Dar es Salaam to Isaka, ended in 2022.', src: 'Central Line (Tanzania) (Wikipedia)' },
  { claim: 'The new line is standard gauge (1,435 mm) and electric, with power from overhead wires', tag: 'recorded', note: '', src: 'Tanzania Standard Gauge Railway (Wikipedia)' },
  { claim: 'The new line allows speeds of no less than 160 km/h', tag: 'official', note: 'TRC’s words: “mwendo kasi usiopungua kilometa 160 kwa saa”.', src: 'TRC: About SGR' },
  { claim: 'One train can carry up to 10,000 tonnes at a time, about the load of 500 lorries', tag: 'official', note: 'TRC’s figure. It is a capacity, not the amount actually carried.', src: 'TRC: About SGR' },
  { claim: 'President John Magufuli laid the foundation stone at Pugu on 12 April 2017', tag: 'official', note: '', src: 'TRC: About SGR' },
  { claim: 'Dar es Salaam to Morogoro was built by Yapı Merkezi (Turkey) and Mota-Engil Africa (Portugal)', tag: 'official', note: 'The contract was signed on 3 February 2017. Its stations are Dar es Salaam, Pugu, Soga, Ruvu, Ngerengere and Morogoro.', src: 'TRC: About SGR; TRC: Dar es Salaam–Morogoro' },
  { claim: 'Passenger trains run on the new line between Dar es Salaam and Dodoma', tag: 'recorded', note: 'Opening dates are not given on TRC’s site, so the story gives none.', src: 'Tanzania Standard Gauge Railway (Wikipedia)' },
  { claim: 'Makutupora to Tabora: 368 km, including 74 km of passing loops, built by Yapı Merkezi', tag: 'official', note: 'Eight stations: Manyoni, Itigi, Kazikazi, Tura, Malongwe, Goweko, Igalula and Tabora.', src: 'TRC: Makutupora–Tabora' },
  { claim: 'Tabora to Isaka: 165 km, including 35 km of passing loops, built by Yapı Merkezi', tag: 'official', note: '', src: 'TRC: Tabora–Isaka' },
  { claim: 'Isaka to Mwanza: 341 km in all, with eight stations', tag: 'official', note: 'TRC’s pages split the 341 km in two different ways, so the story gives only the total.', src: 'TRC: Isaka–Mwanza' },
  { claim: 'TRC plans a network of at least 2,561 km, linking the coast with neighbouring countries', tag: 'official', note: '', src: 'TRC: About SGR' },
  { claim: 'Lines towards Burundi and Rwanda are planned', tag: 'recorded', note: 'Drawn on the map as straight sketches, not routes.', src: 'Tanzania Standard Gauge Railway (Wikipedia)' },
  { claim: 'The routes of the sections being built from Tabora to Isaka and to Kigoma', tag: 'illustrative', note: 'Not yet fully mapped; drawn along the old line.', src: 'OpenStreetMap' },
  { claim: 'The trains, station, foundation stone and porters', tag: 'illustrative', note: 'Generic models, drawn larger than life. Not copies of real trains or buildings.', src: 'OpenStreetMap' },
];

/** Figures on TRC's own pages that contradict each other: left out of the story. */
export const trcProblems = [
  'Isaka–Mwanza is given as “341 km” with “49 km main line and 92 km of loops” (49 + 92 = 141); the About page gives 249 km for this phase.',
  'Morogoro–Makutupora is given as both 422 km and 442 km on the About page.',
  'The About page gives “1,219 km of main line”, but its five phase lengths add up to 1,395 km.',
  'Several project pages carry old plans, such as completion “by February 2021”, so status and dates are not taken from them.',
];

export const timeline = [
  { era: 'old', date: 'Before 1900', title: 'Caravans carry goods on foot from the coast to Tabora and Lake Tanganyika', src: 'Central Line (Tanzania) (Wikipedia)' },
  { era: 'old', date: '1905', title: 'A German company begins the Central Line from Dar es Salaam', src: 'Central Line (Tanzania) (Wikipedia)' },
  { era: 'old', date: '1914', title: 'The line reaches Kigoma on Lake Tanganyika', src: 'Central Line (Tanzania) (Wikipedia)' },
  { era: 'old', date: '1923–1928', title: 'A branch is built from Tabora to Mwanza', src: 'Central Line (Tanzania) (Wikipedia)' },
  { era: 'new', date: '3 Feb 2017', title: 'TRC signs the contract for Dar es Salaam to Morogoro', src: 'TRC: Dar es Salaam–Morogoro' },
  { era: 'new', date: '12 Apr 2017', title: 'President Magufuli lays the foundation stone at Pugu', src: 'TRC: About SGR' },
  { era: 'new', date: 'Today', title: 'Trains run from Dar es Salaam to Dodoma; the line is being built towards Tabora, Mwanza and Kigoma', src: 'Tanzania Standard Gauge Railway (Wikipedia); TRC: About SGR' },
];

export const discussion = {
  secondary: [
    'Why do you think the first railway followed the old caravan road?',
    'What is a railway gauge? Why might a country build a new line instead of widening the old one?',
    'TRC says one freight train can carry the load of about 500 lorries. What difference could that make to roads and to prices?',
    'Look at the map of the new line. Which towns and neighbouring countries could it link?',
  ],
  university: [
    'Compare the reasons for building the Central Line in 1905 with the reasons given for the SGR today.',
    'TRC’s own pages give different lengths for the same sections. How should a researcher handle official figures that disagree?',
    'What evidence would you need, over the next ten years, to judge what the new railway has changed?',
  ],
};

export const bibliography: { key: string; ref: string }[] = [
  { key: 'Central Line (Tanzania) (Wikipedia)', ref: '“Central Line (Tanzania)”. Wikipedia, revision 1368436338, read 15 December 2026. Its point on the caravan route cites Vourlias, C. (2011), The Observer, 2 July 2011.' },
  { key: 'OpenStreetMap', ref: 'OpenStreetMap contributors. Railway lines and stations in Tanzania, read 15 December 2026 through the Overpass API. © OpenStreetMap contributors, Open Database License (ODbL).' },
  { key: 'Tanzania Standard Gauge Railway (Wikipedia)', ref: '“Tanzania Standard Gauge Railway”. Wikipedia, revision 1389827012, read 15 December 2026.' },
  { key: 'TRC: About SGR', ref: 'Tanzania Railways Corporation. “Kuhusu SGR” (About the SGR). https://www.trc.co.tz/pages/about-sgr, read 15 December 2026.' },
  { key: 'TRC: Dar es Salaam–Morogoro', ref: 'Tanzania Railways Corporation. Project page, Dar es Salaam–Morogoro. https://www.trc.co.tz/pages/dar-moro-project, read 15 December 2026.' },
  { key: 'TRC: Isaka–Mwanza', ref: 'Tanzania Railways Corporation. Project page, Isaka–Mwanza. https://www.trc.co.tz/pages/isaka-mwanza-project, read 15 December 2026.' },
  { key: 'TRC: Makutupora–Tabora', ref: 'Tanzania Railways Corporation. Project page, Makutupora–Tabora. https://www.trc.co.tz/pages/makutupora-tabora-project, read 15 December 2026.' },
  { key: 'TRC: Tabora–Isaka', ref: 'Tanzania Railways Corporation. Project page, Tabora–Isaka. https://www.trc.co.tz/pages/tabora-isaka-project, read 15 December 2026.' },
];
