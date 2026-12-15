/**
 * The dam in the gorge: the Julius Nyerere Hydropower Station, as a short interactive 3D story (/learn/nyerere-dam).
 * One or two short sentences per screen, in English and Kiswahili. `src` keys match the bibliography in src/data/learn/nyerere.ts.
 * `cam` is a 3D camera shot: [lon, lat] to look at, distance (km), bearing of the camera from that point (0 = from the south,
 * 90 = from the east) and tilt above the horizon (degrees). `water` (0–1) is how full the lake is, `rise` (0–1) how high the dam
 * wall stands; both ease to the value of the beat (or of the slider, on the 'fill' and 'build' moments).
 * Decisions (Gideon, 15 Dec 2026): the builder's and Wikipedia's figures are shown beside the Ministry's, each labelled; news dates
 * are used, labelled with the outlet and whom it quotes; no cost; no mention of the reserve.
 * The Kiswahili is a first draft for a native speaker to check.
 */
type T = { en: string; sw: string };
export type Cam = { at: [number, number]; dist: number; az: number; tilt: number };
export type Beat = { text: T; date?: T; on?: string[]; cam?: Cam; sky?: 'day' | 'dawn' | 'night'; fx?: 'boom' | 'booms' | 'chime' | 'rise' | 'static'; interact?: string; water?: number; rise?: number };
export type Scene = { id: string; name: T; date: T; place: T; on: string[]; view: 'full'; cam: Cam; sky?: 'day' | 'dawn' | 'night'; mood: number; src: string; note?: T; beats: Beat[]; water?: number; rise?: number };

// places (OpenStreetMap; the dam anchor is the river bed under the spillway)
export const DAM: [number, number] = [37.8495, -7.80407];
export const POWER: [number, number] = [37.85414, -7.802]; // the power house
export const YARD: [number, number] = [37.85355, -7.79824]; // the switchyard (substation)
export const INTAKE: [number, number] = [37.8474, -7.8008]; // intake towers (approximate)

export const INTRO: Cam = { at: [38.25, -8.0], dist: 260, az: 0, tilt: 58 };
const RIVER: Cam = { at: [38.3, -7.98], dist: 175, az: 0, tilt: 50 };
const GORGE: Cam = { at: [37.851, -7.806], dist: 8, az: 75, tilt: 36 };
const DAM_FRONT: Cam = { at: [37.8492, -7.8032], dist: 2.6, az: 100, tilt: 20 };
const DAM_HIGH: Cam = { at: [37.8495, -7.8025], dist: 3.6, az: 125, tilt: 38 };
const LAKE: Cam = { at: [37.72, -8.03], dist: 80, az: 40, tilt: 48 };
const STATION: Cam = { at: [37.852, -7.8012], dist: 2.3, az: 160, tilt: 38 };
const GRID: Cam = { at: [37.8535, -7.7988], dist: 1.7, az: 150, tilt: 40 };

export const ui = {
  title: { en: 'The dam in the gorge', sw: 'Bwawa korongoni' },
  sub: { en: 'The Julius Nyerere Hydropower Station · 1928 to today', sw: 'Bwawa la Kufua Umeme la Julius Nyerere · 1928 hadi leo' },
  tagline: { en: 'A river, a narrow gorge and an idea nearly a century old. Raise the wall, fill the lake and switch on the turbines. A 3D story, about 7 minutes, with sound.', sw: 'Mto, korongo jembamba na wazo la karibu karne moja. Inua ukuta, jaza ziwa na uwashe mitambo. Hadithi ya 3D, takriban dakika 7, pamoja na sauti.' },
  quoteNote: { en: 'Stamps show where each figure comes from: the Ministry of Energy, the builder (Elsewedy Electric) or a named news report.', sw: 'Mihuri inaonyesha chanzo cha kila takwimu: Wizara ya Nishati, mjenzi (Elsewedy Electric) au taarifa ya habari iliyotajwa.' },
  drag: { en: 'Drag to turn the view. Scroll to zoom.', sw: 'Buruta kugeuza mandhari. Sogeza kukuza.' },
  guess: { en: 'Your guess', sw: 'Ubashiri wako' },
  notQuite: { en: 'Not quite. Try again.', sw: 'Siyo hiyo. Jaribu tena.' },
  ministry: { en: 'Ministry', sw: 'Wizara' },
  builder: { en: 'Builder’s figure', sw: 'Takwimu ya mjenzi' },
  news: { en: 'News', sw: 'Habari' },
  how: { en: 'How dams work', sw: 'Mabwawa yanavyofanya kazi' },
  // 1. where to build
  whereQ: { en: 'Guess first: where would you build a dam on this river?', sw: 'Bashiri kwanza: ungejenga bwawa wapi kwenye mto huu?' },
  where: [
    { k: { en: 'On the wide plain', sw: 'Kwenye uwanda mpana' } },
    { k: { en: 'In the narrow gorge', sw: 'Kwenye korongo jembamba' }, right: true },
    { k: { en: 'At the river mouth', sw: 'Kwenye mdomo wa mto' } },
  ],
  whereDone: { en: 'In the gorge. Where the valley is narrow and deep, a shorter wall can hold back a great deal of water.', sw: 'Korongoni. Pale bonde lilipo jembamba na refu, ukuta mfupi zaidi unaweza kuzuia maji mengi sana.' },
  // 2. raise the wall
  buildHint: { en: 'Drag to raise the wall:', sw: 'Buruta kuinua ukuta:' },
  buildDone: { en: 'The wall is made of roller-compacted concrete: layers of dry concrete, spread and pressed flat by heavy rollers.', sw: 'Ukuta umejengwa kwa zege iliyoshindiliwa kwa roli: tabaka za zege kavu, zilizotandazwa na kushindiliwa na roli nzito.' },
  // 3. how tall
  heightQ: { en: 'Guess: how tall is the dam?', sw: 'Bashiri: bwawa lina urefu gani kwenda juu?' },
  height: [
    { k: { en: '34 m', sw: 'm 34' } },
    { k: { en: '134 m', sw: 'm 134' }, right: true },
    { k: { en: '334 m', sw: 'm 334' } },
  ],
  heightDone: { en: '134 metres: about as tall as a 40-storey building.', sw: 'Mita 134: takriban kama jengo la ghorofa 40.' },
  // 4. progress, June 2024 (Ministry project sheet)
  progQ: { en: 'Tap each part: how far was it built by June 2024?', sw: 'Gusa kila sehemu: ilikuwa imejengwa kwa kiasi gani kufikia Juni 2024?' },
  progress: [
    { k: { en: 'Main dam', sw: 'Bwawa kuu' }, v: '99.42%' },
    { k: { en: 'Water tunnels', sw: 'Njia za maji' }, v: '99.90%' },
    { k: { en: 'Switchyard', sw: 'Kituo cha kupoza umeme' }, v: '99.96%' },
    { k: { en: 'Power house', sw: 'Jengo la mitambo' }, v: '94.55%' },
    { k: { en: 'Installing the machines', sw: 'Ufungaji wa mitambo' }, v: '92.43%' },
  ],
  progDone: { en: 'Almost finished: the Ministry put the whole project at 98.01% by June 2024.', sw: 'Karibu kukamilika: Wizara ilisema mradi mzima ulikuwa umefikia asilimia 98.01 kufikia Juni 2024.' },
  // 5. fill the lake
  fillHint: { en: 'Drag to fill the lake:', sw: 'Buruta kujaza ziwa:' },
  fillDone: { en: 'The lake can hold 34 billion cubic metres of water, and stretches about 100 km up the valley.', sw: 'Ziwa linaweza kuhifadhi mita za ujazo bilioni 34 za maji, na linaenea takriban km 100 juu ya bonde.' },
  // 6. switch on the turbines
  turbQ: { en: 'Switch on the turbines, one by one.', sw: 'Washa mitambo, mmoja baada ya mwingine.' },
  turbine: { en: 'Turbine', sw: 'Mtambo' },
  turbDone: { en: 'Nine turbines of 235 MW each: 2,115 MW in all.', sw: 'Mitambo tisa ya MW 235 kila mmoja: MW 2,115 kwa jumla.' },
};

export const question = {
  q: { en: 'What should Tanzania do with its new electricity?', sw: 'Tanzania ifanye nini na umeme wake mpya?' },
  options: [
    { en: 'Connect more homes', sw: 'Kuunganisha nyumba zaidi' },
    { en: 'Factories and jobs', sw: 'Viwanda na ajira' },
    { en: 'Run electric trains', sw: 'Kuendesha treni za umeme' },
    { en: 'Sell power to neighbours', sw: 'Kuuza umeme kwa nchi jirani' },
  ],
  answer: { en: 'Each could matter, and a country can do several at once. Which would you put first, and why?', sw: 'Kila moja linaweza kuwa muhimu, na nchi inaweza kufanya kadhaa kwa wakati mmoja. Wewe ungeanza na lipi, na kwa nini?' },
};


export const scenes: Scene[] = [
  {
    id: 'today', name: { en: 'Water and power', sw: 'Maji na umeme' }, date: { en: 'Today', sw: 'Leo' }, place: { en: 'Rufiji River, Tanzania', sw: 'Mto Rufiji, Tanzania' },
    on: ['dam', 'jets', 'station', 'pl-dam'], view: 'full', cam: DAM_FRONT, sky: 'dawn', mood: 0.1, src: 'Ministry of Energy (nishati.go.tz); Julius Nyerere Hydropower Station (Wikipedia)', water: 1, rise: 1,
    note: { en: 'The dam, spillway and power station are simplified models made after the Ministry’s photos. Heights are exaggerated ×1.5.', sw: 'Bwawa, njia ya kumwaga maji na kituo cha umeme ni mifano rahisi iliyotengenezwa kufuata picha za Wizara. Miinuko imekuzwa mara 1.5.' },
    beats: [
      { text: { en: 'Water pours from a dam on the Rufiji River. Behind it, a new lake fills a valley.', sw: 'Maji yanamwagika kutoka bwawa kwenye Mto Rufiji. Nyuma yake, ziwa jipya limejaa bondeni.' }, fx: 'rise' },
      { text: { en: 'This is the Julius Nyerere Hydropower Station. The Ministry of Energy says it can produce 2,115 megawatts of electricity.', sw: 'Hiki ni Kituo cha Kufua Umeme kwa Maji cha Julius Nyerere. Wizara ya Nishati inasema kina uwezo wa kuzalisha megawati 2,115 za umeme.' }, cam: DAM_HIGH },
    ],
  },
  {
    id: 'river', name: { en: 'The river', sw: 'Mto' }, date: { en: 'Before the dam', sw: 'Kabla ya bwawa' }, place: { en: 'The Rufiji, from the hills to the sea', sw: 'Rufiji, kutoka milimani hadi baharini' },
    on: ['pl-gorge'], view: 'full', cam: RIVER, mood: 0.15, src: 'Julius Nyerere Hydropower Station (Wikipedia)', water: 0, rise: 0,
    note: { en: 'The river is traced from OpenStreetMap. The satellite picture is from 2016, before the dam was built.', sw: 'Mto umechorwa kutoka OpenStreetMap. Picha ya satelaiti ni ya 2016, kabla ya bwawa kujengwa.' },
    beats: [
      { text: { en: 'The Rufiji flows east to the Indian Ocean. On the way it squeezes through a narrow rock gorge, known as Stiegler’s Gorge.', sw: 'Rufiji unatiririka mashariki hadi Bahari ya Hindi. Njiani unapita katika korongo jembamba la miamba, linalojulikana kama Korongo la Stiegler.' }, on: ['names', 'river'] },
      { text: { en: 'Engineers had their eye on this gorge for a long time.', sw: 'Wahandisi walilitazama korongo hili kwa muda mrefu.' }, cam: GORGE, interact: 'where' },
    ],
  },
  {
    id: 'idea', name: { en: 'An old idea', sw: 'Wazo la zamani' }, date: { en: '1928 to 2019', sw: '1928 hadi 2019' }, place: { en: 'Stiegler’s Gorge', sw: 'Korongo la Stiegler' },
    on: ['pl-gorge'], view: 'full', cam: GORGE, mood: 0.2, src: 'Julius Nyerere Hydropower Station (Wikipedia)', water: 0, rise: 0,
    beats: [
      { text: { en: 'Engineers surveyed the gorge in 1928–1929, and a study in 1961 looked at it again.', sw: 'Wahandisi walilipima korongo mwaka 1928–1929, na utafiti wa mwaka 1961 ulilitazama tena.' }, date: { en: '1928–1961', sw: '1928–1961' } },
      { text: { en: 'Work on the dam began in 2019.', sw: 'Ujenzi wa bwawa ulianza mwaka 2019.' }, date: { en: '2019', sw: '2019' }, fx: 'chime' },
    ],
  },
  {
    id: 'build', name: { en: 'Build the dam', sw: 'Jenga bwawa' }, date: { en: 'From 2019', sw: 'Kuanzia 2019' }, place: { en: 'Stiegler’s Gorge', sw: 'Korongo la Stiegler' },
    on: ['dam'], view: 'full', cam: DAM_FRONT, mood: 0.15, src: 'Elsewedy Electric: Julius Nyerere Hydropower Project; Julius Nyerere Hydropower Station (Wikipedia)', water: 0, rise: 1,
    note: { en: 'The wall is a simplified model on the line of the real dam (OpenStreetMap). The crest height is estimated from elevation data.', sw: 'Ukuta ni mfano rahisi kwenye mstari wa bwawa halisi (OpenStreetMap). Urefu wa kilele umekadiriwa kutokana na data ya miinuko.' },
    beats: [
      { text: { en: 'A wall goes up across the gorge, layer by layer.', sw: 'Ukuta unapanda kuvuka korongo, tabaka baada ya tabaka.' }, interact: 'build', rise: 0 },
      { text: { en: 'It is a big wall.', sw: 'Ni ukuta mkubwa.' }, cam: DAM_HIGH, interact: 'height' },
      { text: { en: 'Around the dam, a power station was built too.', sw: 'Kuzunguka bwawa, kituo cha umeme kilijengwa pia.' }, on: ['station', 'parts'], cam: STATION, interact: 'progress', date: { en: 'June 2024', sw: 'Juni 2024' } },
    ],
  },
  {
    id: 'fill', name: { en: 'Fill the lake', sw: 'Jaza ziwa' }, date: { en: 'From 2022', sw: 'Kuanzia 2022' }, place: { en: 'The Rufiji valley', sw: 'Bonde la Rufiji' },
    on: ['dam', 'pl-lake'], view: 'full', cam: LAKE, mood: 0.15, src: 'Elsewedy Electric: Julius Nyerere Hydropower Project; Julius Nyerere Hydropower Station (Wikipedia); OpenStreetMap', water: 1, rise: 1,
    note: { en: 'The shoreline is the lake’s outline in OpenStreetMap. The water level is estimated from elevation data. The picture under the water is from 2016, before the lake.', sw: 'Ufukwe ni mpaka wa ziwa kwenye OpenStreetMap. Kina cha maji kimekadiriwa kutokana na data ya miinuko. Picha iliyo chini ya maji ni ya 2016, kabla ya ziwa.' },
    beats: [
      { text: { en: 'With the wall closed, the river backs up behind it.', sw: 'Ukuta ukishafungwa, maji ya mto yanarudi nyuma yake.' }, interact: 'fill', water: 0 },
    ],
  },
  {
    id: 'power', name: { en: 'From water to power', sw: 'Kutoka maji hadi umeme' }, date: { en: 'Today', sw: 'Leo' }, place: { en: 'The power house', sw: 'Jengo la mitambo' },
    on: ['dam', 'station', 'parts'], view: 'full', cam: STATION, mood: 0.1, src: 'Elsewedy Electric: Julius Nyerere Hydropower Project; Ministry of Energy: JNHPP project sheet', water: 1, rise: 1,
    note: { en: 'The intake towers and surge shafts are placed after the Ministry’s photos; their positions are approximate.', sw: 'Minara ya kuingiza maji na mashimo ya kupunguza msukumo imewekwa kufuata picha za Wizara; mahali pake ni takriban.' },
    beats: [
      { text: { en: 'Water from the lake enters intake towers, rushes down three tunnels and spins the turbines in the power house.', sw: 'Maji kutoka ziwani yanaingia kwenye minara ya kuingiza maji, yanashuka kwa kasi katika njia tatu za chini ya ardhi na kuzungusha mitambo ndani ya jengo la mitambo.' } },
      { text: { en: 'Each turbine turns a generator.', sw: 'Kila mtambo unazungusha jenereta.' }, interact: 'turbines' },
      { text: { en: 'By June 2024, the Ministry reported, three of the nine had been switched on.', sw: 'Kufikia Juni 2024, Wizara iliripoti, mitambo mitatu kati ya tisa ilikuwa imewashwa.' }, date: { en: 'June 2024', sw: 'Juni 2024' }, fx: 'chime' },
    ],
  },
  {
    id: 'spill', name: { en: 'The spillway', sw: 'Njia ya kumwaga maji' }, date: { en: 'Today', sw: 'Leo' }, place: { en: 'Below the dam', sw: 'Chini ya bwawa' },
    on: ['dam', 'jets', 'pl-spill'], view: 'full', cam: DAM_FRONT, mood: 0.1, src: 'Ministry of Energy: JNHPP project sheet', water: 1, rise: 1,
    note: { en: 'How spillways work, in general. The Ministry’s photos show the jets falling into the gorge.', sw: 'Jinsi njia za kumwaga maji zinavyofanya kazi kwa ujumla. Picha za Wizara zinaonyesha maji yakianguka korongoni.' },
    beats: [
      { text: { en: 'When the lake is full, gates on the spillway let extra water out. The jets fall into a plunge pool below the dam.', sw: 'Ziwa likijaa, milango ya njia ya kumwaga maji inaachia maji ya ziada. Maji yanaanguka kwenye dimbwi lililo chini ya bwawa.' }, fx: 'rise' },
    ],
  },
  {
    id: 'grid', name: { en: 'To the grid', sw: 'Kwenye gridi' }, date: { en: 'Today', sw: 'Leo' }, place: { en: 'The switchyard', sw: 'Kituo cha kupoza umeme' },
    on: ['dam', 'station', 'pl-yard'], view: 'full', cam: GRID, mood: 0.1, src: 'Elsewedy Electric: Julius Nyerere Hydropower Project; News: Xinhua, 22 Aug 2026; News: Reuters, 22 Aug 2026', water: 1, rise: 1,
    beats: [
      { text: { en: 'A substation raises the voltage and sends the power out on 400 kV lines.', sw: 'Kituo cha kupoza umeme kinapandisha volteji na kusafirisha umeme kupitia njia za kV 400.' } },
      { text: { en: 'On 22 August 2026, President Samia Suluhu Hassan opened the station.', sw: 'Tarehe 22 Agosti 2026, Rais Samia Suluhu Hassan alizindua kituo hicho.' }, date: { en: '22 August 2026', sw: '22 Agosti 2026' }, cam: DAM_HIGH, on: ['jets'], fx: 'chime' },
    ],
  },
  {
    id: 'question', name: { en: 'Your turn', sw: 'Zamu yako' }, date: { en: 'Think about it', sw: 'Fikiria' }, place: { en: '', sw: '' },
    on: ['dam', 'jets', 'station', 'pl-lake'], view: 'full', cam: LAKE, mood: 0.1, src: 'Ministry of Energy (nishati.go.tz)', water: 1, rise: 1,
    beats: [{ text: question.q, interact: 'question' }],
  },
];
