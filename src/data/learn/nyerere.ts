/**
 * African Intelligence: Learn — The dam in the gorge (the Julius Nyerere Hydropower Station): sources, evidence register and the
 * "Go deeper" guide. Story words: src/data/learn/nyerere-story.ts. Stage 1 notes: docs/learn-jnhpp-stage1-evidence.md. Check citations:
 *   node scripts/verify-learn-sources.mjs src/data/learn/nyerere-story.ts src/data/learn/nyerere.ts
 *   node scripts/verify-learn-sources.mjs src/data/learn/nyerere.ts
 * DECISIONS (Gideon, 15 Dec 2026): the builder's and Wikipedia's figures are shown beside the Ministry's, each labelled; news dates
 * are used, labelled; no cost; no mention of the reserve.
 * Not used: "first power in February 2024" (seen only in a search summary of a news report that could not be opened, 15 Dec 2026).
 * THE 3D MAP: terrain from AWS Terrain Tiles (Mapzen; sources include NASA SRTM), built with scripts/build-terrain.mjs:
 *   region.bin: lon 36.9..39.6, lat −8.9..−7.2, z9, step 0.01°; lake.bin: lon 37.4..37.95, lat −8.45..−7.7, z11, step 0.002°;
 *   dam.bin: lon 37.8..37.9, lat −7.84..−7.77, z13, step 0.0002°.
 * Colour: Sentinel-2 cloudless 2016 by EOX (CC BY 4.0), before the dam, for the region, the lake and the dam. Lake outline, dam line, power house,
 * substation and river: OpenStreetMap (ODbL), in src/data/learn/nyerere-geo.ts. Models made with three.js by
 * scripts/nyerere-models.mjs, after the Ministry's photos.
 */

export const meta = {
  title: 'The dam in the gorge: the Julius Nyerere Hydropower Station',
  articles: [
    { title: 'Julius Nyerere Hydropower Station', revision: '1380705244', url: 'https://en.wikipedia.org/w/index.php?title=Julius_Nyerere_Hydropower_Station&oldid=1380705244' },
  ],
  read: '15 December 2026',
};

/** Evidence register: every key claim in the story, with its tag. */
export const evidence: { claim: string; tag: 'official' | 'builder' | 'recorded' | 'news' | 'illustrative'; note: string; src: string }[] = [
  { claim: 'The station is on the Rufiji River and can produce 2,115 MW', tag: 'official', note: 'Ministry of Energy: “umejengwa katika maporomoko ya mto Rufiji umekamilika na una uwezo wa kuzalisha umeme Megawati 2,115”.', src: 'Ministry of Energy (nishati.go.tz)' },
  { claim: 'The river passes through a narrow gorge, Stiegler’s Gorge', tag: 'recorded', note: 'The name dates from 1901.', src: 'Julius Nyerere Hydropower Station (Wikipedia)' },
  { claim: 'The gorge was surveyed in 1928–1929 and studied again in 1961', tag: 'recorded', note: 'The 1961 study was by the FAO.', src: 'Julius Nyerere Hydropower Station (Wikipedia)' },
  { claim: 'Construction began in 2019', tag: 'recorded', note: 'The contract was signed in 2018.', src: 'Julius Nyerere Hydropower Station (Wikipedia)' },
  { claim: 'The dam is roller-compacted concrete (RCC), 134 m high', tag: 'builder', note: 'Wikipedia’s infobox agrees; its text also says 131 m (see below).', src: 'Elsewedy Electric: Julius Nyerere Hydropower Project' },
  { claim: 'Progress to June 2024: main dam 99.42%, power waterways 99.90%, switchyard 99.96%, power house 94.55%, installation 92.43%; overall 98.01%', tag: 'official', note: 'From the Ministry’s project sheet (in Kiswahili), posted 30 October 2024.', src: 'Ministry of Energy: JNHPP project sheet' },
  { claim: 'The reservoir holds 34 billion m³', tag: 'builder', note: '', src: 'Elsewedy Electric: Julius Nyerere Hydropower Project' },
  { claim: 'The lake is about 100 km long', tag: 'recorded', note: '', src: 'Julius Nyerere Hydropower Station (Wikipedia)' },
  { claim: 'Water reaches the power house through three power tunnels', tag: 'builder', note: '', src: 'Elsewedy Electric: Julius Nyerere Hydropower Project' },
  { claim: 'Nine turbines of 235 MW each', tag: 'official', note: '“Mitambo mitatu kati ya tisa imewashwa ambapo kila mmoja una uwezo wa kuzalisha 235MW.” The builder gives the same: “9 x 235 MW vertical Francis hydroturbines”.', src: 'Ministry of Energy: JNHPP project sheet; Elsewedy Electric: Julius Nyerere Hydropower Project' },
  { claim: 'Three of the nine turbines had been switched on by June 2024', tag: 'official', note: '', src: 'Ministry of Energy: JNHPP project sheet' },
  { claim: 'A 400 kV substation sends the power to the grid', tag: 'builder', note: '', src: 'Elsewedy Electric: Julius Nyerere Hydropower Project' },
  { claim: 'President Samia Suluhu Hassan inaugurated the station on 22 August 2026', tag: 'news', note: '', src: 'News: Xinhua, 22 Aug 2026; News: Reuters, 22 Aug 2026' },
  { claim: 'The shape of the dam, spillway, intake towers, surge shafts, power house and switchyard', tag: 'illustrative', note: 'Simplified models placed on the OpenStreetMap outlines, after the Ministry’s photos. The intake towers and surge shafts are placed by eye.', src: 'OpenStreetMap; Ministry of Energy: JNHPP project sheet' },
  { claim: 'The height of the crest (about 196 m above sea level) and of the lake (about 180 m)', tag: 'illustrative', note: 'Estimated by Native Media from elevation data around the dam and the lake shore. Not published figures.', src: 'OpenStreetMap' },
];

/** Where the sources disagree, and what the story does. */
export const disagreements = [
  { topic: 'Dam height', detail: '134 m (the builder; Wikipedia’s infobox) against “131m high and 700m wide” in Wikipedia’s text, which describes a redesign.', used: 'The story uses 134 m, labelled as the builder’s figure.' },
  { topic: 'Yearly output', detail: 'About 6,307 GWh a year (the builder) against an estimated 5,920 GWh (Wikipedia).', used: 'Left out of the story.' },
  { topic: '1,200 km²', detail: 'Wikipedia’s infobox calls it the catchment area; its text calls it the area of the lake.', used: 'Left out of the story.' },
  { topic: 'Region', detail: 'Pwani (the Ministry’s sheet; Wikipedia’s text) against Morogoro (Wikipedia’s infobox). The river is the boundary at the gorge.', used: 'The story names the river, not the region.' },
];

export const timeline = [
  { date: '1901', title: 'The gorge is named after Stiegler', src: 'Julius Nyerere Hydropower Station (Wikipedia)' },
  { date: '1928–1929', title: 'Engineers survey the gorge', src: 'Julius Nyerere Hydropower Station (Wikipedia)' },
  { date: '1961', title: 'An FAO study looks at the gorge again', src: 'Julius Nyerere Hydropower Station (Wikipedia)' },
  { date: '2017–2018', title: 'The project is revived and the contract signed', src: 'Julius Nyerere Hydropower Station (Wikipedia)' },
  { date: '2019', title: 'Construction begins', src: 'Julius Nyerere Hydropower Station (Wikipedia)' },
  { date: 'June 2024', title: 'The project is 98.01% complete; three of nine turbines are switched on', src: 'Ministry of Energy: JNHPP project sheet' },
  { date: '22 Aug 2026', title: 'President Samia Suluhu Hassan inaugurates the station', src: 'News: Xinhua, 22 Aug 2026; News: Reuters, 22 Aug 2026' },
];

export const discussion = {
  secondary: [
    'Why is a narrow gorge a good place for a dam? Use the 3D map to explain.',
    'Follow the water: from the lake to the turbines to your light switch. What happens at each step?',
    'The station has nine turbines of 235 MW. Why might engineers build nine smaller machines rather than one huge one?',
    'Which would you choose for the new electricity: homes, factories, trains or exports? Give a reason.',
  ],
  university: [
    'The builder, the Ministry and Wikipedia give slightly different figures for the same dam. How should a researcher choose between them?',
    'Engineers looked at this gorge in 1928 and in 1961, but building began only in 2019. What changes might explain the gap?',
    'Installed capacity (MW) and energy produced (GWh) are different things. Why do the sources disagree more about the second?',
  ],
};

export const bibliography: { key: string; ref: string }[] = [
  { key: 'Elsewedy Electric: Julius Nyerere Hydropower Project', ref: 'Elsewedy Electric. Project page, Julius Nyerere Hydropower Project. https://www.elsewedyelectric.com/project?id=155, read 15 December 2026. The builder’s own figures.' },
  { key: 'Julius Nyerere Hydropower Station (Wikipedia)', ref: '“Julius Nyerere Hydropower Station”. Wikipedia, revision 1380705244 (17 October 2026), read 15 December 2026.' },
  { key: 'Ministry of Energy (nishati.go.tz)', ref: 'Wizara ya Nishati (Ministry of Energy), Tanzania. Homepage, https://www.nishati.go.tz, read 15 December 2026.' },
  { key: 'Ministry of Energy: JNHPP project sheet', ref: 'Wizara ya Nishati. “Mradi wa Kufua Umeme kwa Maji wa Julius Nyerere (JNHPP) MW 2115”, project sheet in Kiswahili, posted 30 October 2024. https://www.nishati.go.tz/uploads/documents/en-1730270316-1.jnhpp.pdf, read 15 December 2026. Its photos were used as a guide for the 3D models; they are not shown.' },
  { key: 'News: Reuters, 22 Aug 2026', ref: 'Reuters. “Tanzania commissions country’s largest hydropower plant”, 22 August 2026, as republished by Energy Global, 24 August 2026. https://www.energyglobal.com/other-renewables/24082026/reuters-tanzania-commissions-countrys-largest-hydropower-plant/, read 15 December 2026.' },
  { key: 'News: Xinhua, 22 Aug 2026', ref: 'Xinhua. “Tanzanian president inaugurates Julius Nyerere Hydropower Plant”, Dar es Salaam, 22 August 2026. https://english.news.cn/africa/20260823/0541102822164c9c8dec4464ad2597aa/c.html, read 15 December 2026.' },
  { key: 'OpenStreetMap', ref: 'OpenStreetMap contributors. Dam (way 895758870), power station (way 895758868), substation (way 1551738289), reservoir (relation 9998429) and the Rufiji River, read 15 December 2026 through the Overpass API. © OpenStreetMap contributors, Open Database License (ODbL).' },
];
