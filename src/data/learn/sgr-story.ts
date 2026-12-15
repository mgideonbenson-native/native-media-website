/**
 * Two railways: the old line and the new, as a short interactive 3D story (/learn/two-railways).
 * One or two short sentences per screen, in English and Kiswahili. `src` keys match the bibliography in src/data/learn/sgr.ts.
 * `cam` is a 3D camera shot: [lon, lat] to look at, distance (km), bearing of the camera from that point (0 = from the south)
 * and tilt above the horizon (degrees). `sky`: day (default), dawn or night.
 * Data rule (Gideon, 15 Dec 2026): figures about the new railway come only from Tanzania Railways Corporation (TRC) itself, and are
 * credited to TRC on screen. No passenger numbers, travel times, progress percentages or costs. No account of how workers were treated.
 * The Kiswahili is a first draft for a native speaker to check.
 */
type T = { en: string; sw: string };
export type Cam = { at: [number, number]; dist: number; az: number; tilt: number };
export type Beat = { text: T; date?: T; on?: string[]; cam?: Cam; sky?: 'day' | 'dawn' | 'night'; fx?: 'boom' | 'booms' | 'chime' | 'rise' | 'static'; interact?: string };
export type Scene = { id: string; name: T; date: T; place: T; on: string[]; view: 'full'; cam: Cam; sky?: 'day' | 'dawn' | 'night'; mood: number; src: string; note?: T; beats: Beat[] };

// stations and towns (station positions from OpenStreetMap)
export const DAR: [number, number] = [39.2729, -6.8269]; // Dar es Salaam SGR station
export const DAR_OLD: [number, number] = [39.2828, -6.8245]; // the Central Line terminus
export const PUGU: [number, number] = [39.1252, -6.8845];
export const MORO: [number, number] = [37.6645, -6.7543]; // Morogoro SGR station
export const KILOSA: [number, number] = [37.0308, -6.8167];
export const DODOMA: [number, number] = [35.7343, -6.2116]; // Dodoma SGR station
export const TABORA: [number, number] = [32.8098, -5.0202];
export const ISAKA: [number, number] = [32.946, -3.905];
export const MWANZA: [number, number] = [32.9014, -2.5197];
export const KIGOMA: [number, number] = [29.6296, -4.8779];

export const INTRO: Cam = { at: [34.6, -6.4], dist: 1700, az: 0, tilt: 58 };
const NIGHT_DAR: Cam = { at: [39.258, -6.83], dist: 13, az: 300, tilt: 34 };
const DAR_UP: Cam = { at: [38.2, -6.7], dist: 330, az: 100, tilt: 42 };
const COUNTRY: Cam = { at: [34.4, -5.9], dist: 1350, az: 0, tilt: 55 };
const WEST: Cam = { at: [33.6, -5.2], dist: 1150, az: 10, tilt: 50 };
const KIGOMA_C: Cam = { at: [30.0, -4.95], dist: 240, az: 80, tilt: 42 };
const DAR_PORT: Cam = { at: [39.24, -6.83], dist: 22, az: 330, tilt: 34 };
const PUGU_C: Cam = { at: [39.124, -6.882], dist: 9, az: 20, tilt: 34 };
const CORRIDOR: Cam = { at: [37.5, -6.6], dist: 560, az: 0, tilt: 48 };
const MORO_C: Cam = { at: [37.67, -6.86], dist: 55, az: 175, tilt: 36 };
const KILOSA_C: Cam = { at: [36.75, -6.62], dist: 140, az: 160, tilt: 40 };
const DODOMA_C: Cam = { at: [35.74, -6.19], dist: 38, az: 20, tilt: 34 };
const NETWORK: Cam = { at: [33.2, -4.5], dist: 1300, az: 0, tilt: 52 };

export const ui = {
  title: { en: 'Two railways: the old line and the new', sw: 'Reli mbili: ya zamani na mpya' },
  sub: { en: 'From the Central Line to the SGR · 1905 to today', sw: 'Kutoka Reli ya Kati hadi SGR · 1905 hadi leo' },
  tagline: { en: 'A caravan road, a German railway that took nine years to reach the lake, and a new electric line on a wider track. Guess, drag, load a train and drive it to Dodoma. A 3D story, about 9 minutes, with sound.', sw: 'Njia ya misafara, reli ya Kijerumani iliyochukua miaka tisa kufika ziwani, na reli mpya ya umeme yenye njia pana zaidi. Bashiri, buruta, pakia treni na uiendeshe hadi Dodoma. Hadithi ya 3D, takriban dakika 9, pamoja na sauti.' },
  quoteNote: { en: 'Figures about the new railway are TRC’s own, from trc.co.tz.', sw: 'Takwimu kuhusu reli mpya ni za TRC yenyewe, kutoka trc.co.tz.' },
  drag: { en: 'Drag to turn the view. Scroll to zoom.', sw: 'Buruta kugeuza mandhari. Sogeza kukuza.' },
  guess: { en: 'Your guess', sw: 'Ubashiri wako' },
  notQuite: { en: 'Not quite. Try again.', sw: 'Siyo hiyo. Jaribu tena.' },
  // 1. which way did the first line go?
  wayQ: { en: 'Guess first: from Dar es Salaam, which way did the first railway head?', sw: 'Bashiri kwanza: kutoka Dar es Salaam, reli ya kwanza ilielekea wapi?' },
  way: [
    { k: { en: 'North, along the coast', sw: 'Kaskazini, kufuata pwani' } },
    { k: { en: 'West, inland to Tabora and the lake', sw: 'Magharibi, bara hadi Tabora na ziwani' }, right: true },
    { k: { en: 'South, towards Lake Nyasa', sw: 'Kusini, kuelekea Ziwa Nyasa' } },
  ],
  wayDone: { en: 'West. The line followed the old caravan road inland, to Tabora and on to Lake Tanganyika.', sw: 'Magharibi. Reli ilifuata njia ya zamani ya misafara kuingia bara, hadi Tabora na kuendelea hadi Ziwa Tanganyika.' },
  // 2. lay the old line
  layHint: { en: 'Drag to lay the line:', sw: 'Buruta kulaza reli:' },
  layDone: { en: '1914: the line reaches Kigoma, on Lake Tanganyika, about 1,250 km from the coast.', sw: '1914: reli inafika Kigoma, kando ya Ziwa Tanganyika, takriban km 1,250 kutoka pwani.' },
  // 3. how much wider?
  gaugeQ: { en: 'Guess: how much wider is the new track than the old one?', sw: 'Bashiri: njia mpya ni pana kuliko ya zamani kwa kiasi gani?' },
  gauge: [
    { k: { en: 'About 4 cm', sw: 'Takriban sm 4' } },
    { k: { en: 'About 43 cm', sw: 'Takriban sm 43' }, right: true },
    { k: { en: 'About 1 metre', sw: 'Takriban mita 1' } },
  ],
  gaugeDone: { en: 'About 43 cm. The old rails are 1,000 mm apart (metre gauge). The new ones are 1,435 mm apart: standard gauge, the width used on many of the world’s railways.', sw: 'Takriban sm 43. Reli za zamani zimeachana kwa mm 1,000 (geji ya mita). Mpya zimeachana kwa mm 1,435: geji ya kawaida, upana unaotumika kwenye reli nyingi duniani.' },
  oldTrack: { en: 'Old line', sw: 'Reli ya zamani' },
  newTrack: { en: 'New line', sw: 'Reli mpya' },
  // 4. speed
  speedQ: { en: 'Guess: how fast does TRC say the new trains can run?', sw: 'Bashiri: TRC inasema treni mpya zinaweza kwenda kwa kasi gani?' },
  speed: [
    { k: { en: '60 km/h', sw: 'km 60 kwa saa' } },
    { k: { en: '100 km/h', sw: 'km 100 kwa saa' } },
    { k: { en: 'At least 160 km/h', sw: 'Angalau km 160 kwa saa' }, right: true },
  ],
  speedDone: { en: 'TRC says the new line allows speeds of no less than 160 km/h.', sw: 'TRC inasema reli mpya inaruhusu kasi isiyopungua km 160 kwa saa.' },
  // 5. load a freight train
  loadHint: { en: 'Drag to load one freight train:', sw: 'Buruta kupakia treni moja ya mizigo:' },
  loadUnit: { en: 'Each lorry stands for 10 lorries.', sw: 'Kila lori linawakilisha malori 10.' },
  loadDone: { en: 'TRC says one train on the new line can carry up to 10,000 tonnes at a time: about the load of 500 lorries.', sw: 'TRC inasema treni moja kwenye reli mpya inaweza kubeba hadi tani 10,000 kwa mkupuo: takriban mzigo wa malori 500.' },
  // 6. next stop
  nextQ: { en: 'Next stop: which town lies under the Uluguru Mountains?', sw: 'Kituo kijacho: mji gani uko chini ya Milima ya Uluguru?' },
  next: [
    { k: { en: 'Dodoma', sw: 'Dodoma' } },
    { k: { en: 'Morogoro', sw: 'Morogoro' }, right: true },
    { k: { en: 'Tabora', sw: 'Tabora' } },
  ],
  nextDone: { en: 'Morogoro. The old line reached it more than a century before the new one.', sw: 'Morogoro. Reli ya zamani ilifika hapa zaidi ya karne moja kabla ya mpya.' },
  // 7. drive to Dodoma
  driveHint: { en: 'Drag to drive the train:', sw: 'Buruta kuendesha treni:' },
  driveDone: { en: 'Dodoma, the capital: the end of the line that carries passengers today.', sw: 'Dodoma, makao makuu: mwisho wa reli inayobeba abiria leo.' },
  // 8. the sections being built (TRC figures)
  secQ: { en: 'Tap each section.', sw: 'Gusa kila kipande.' },
  sections: [
    { k: { en: 'Makutupora – Tabora', sw: 'Makutupora – Tabora' }, v: { en: '368 km, with 74 km of passing loops. Builder: Yapı Merkezi.', sw: 'Km 368, zikiwemo km 74 za njia za kupishana. Mjenzi: Yapı Merkezi.' }, src: 'TRC: Makutupora–Tabora' },
    { k: { en: 'Tabora – Isaka', sw: 'Tabora – Isaka' }, v: { en: '165 km, with 35 km of passing loops. Builder: Yapı Merkezi.', sw: 'Km 165, zikiwemo km 35 za njia za kupishana. Mjenzi: Yapı Merkezi.' }, src: 'TRC: Tabora–Isaka' },
    { k: { en: 'Isaka – Mwanza', sw: 'Isaka – Mwanza' }, v: { en: '341 km in all, to Mwanza on Lake Victoria.', sw: 'Km 341 kwa jumla, hadi Mwanza kando ya Ziwa Viktoria.' }, src: 'TRC: Isaka–Mwanza' },
    { k: { en: 'Tabora – Kigoma', sw: 'Tabora – Kigoma' }, v: { en: 'To Lake Tanganyika. Its route on the map is approximate.', sw: 'Hadi Ziwa Tanganyika. Njia yake kwenye ramani ni takriban.' }, src: 'TRC: About SGR', noStamp: true },
  ],
  secDone: { en: 'Solid line: trains run today. Dashed: being built. Dotted: planned.', sw: 'Mstari kamili: treni zinapita leo. Vistari: inajengwa. Vitone: imepangwa.' },
};

export const question = {
  q: { en: 'What will the new railway change most?', sw: 'Reli mpya itabadilisha nini zaidi?' },
  options: [
    { en: 'Travel between cities', sw: 'Safari kati ya miji' },
    { en: 'The cost of moving goods', sw: 'Gharama ya kusafirisha mizigo' },
    { en: 'The towns along the line', sw: 'Miji iliyo kando ya reli' },
    { en: 'Links with neighbouring countries', sw: 'Mawasiliano na nchi jirani' },
  ],
  answer: { en: 'Each could matter, and it is too early to know which will matter most. What would you look at, over the next few years, to find out?', sw: 'Kila moja linaweza kuwa muhimu, na ni mapema mno kujua lipi litakuwa muhimu zaidi. Ungeangalia nini, katika miaka michache ijayo, ili kujua?' },
};

export const scenes: Scene[] = [
  {
    id: 'today', name: { en: 'A train leaves Dar', sw: 'Treni yaondoka Dar' }, date: { en: 'Today', sw: 'Leo' }, place: { en: 'Dar es Salaam', sw: 'Dar es Salaam' },
    on: ['pl-dar', 'station-dar', 'train-dar', 'sgr'], view: 'full', cam: NIGHT_DAR, sky: 'dawn', mood: 0.1, src: 'TRC: About SGR; Tanzania Standard Gauge Railway (Wikipedia)',
    note: { en: 'The train and the station are generic models, not copies of the real ones, and are drawn larger than life.', sw: 'Treni na stesheni ni mifano ya jumla, si nakala za halisi, na zimechorwa kubwa kuliko uhalisia.' },
    beats: [
      { text: { en: 'A train leaves Dar es Salaam for Dodoma. It runs on electricity, on a new, wider track.', sw: 'Treni inaondoka Dar es Salaam kwenda Dodoma. Inatumia umeme, kwenye njia mpya, pana zaidi.' }, fx: 'rise' },
      { text: { en: 'It is not the first railway to head west from this city. The first was begun more than a hundred years ago.', sw: 'Si reli ya kwanza kuelekea magharibi kutoka mji huu. Ya kwanza ilianzishwa zaidi ya miaka mia moja iliyopita.' }, on: ['old'], cam: DAR_UP, sky: 'dawn' },
    ],
  },
  {
    id: 'caravans', name: { en: 'Before the rails', sw: 'Kabla ya reli' }, date: { en: 'The 1800s', sw: 'Karne ya 19' }, place: { en: 'From the coast to the lakes', sw: 'Kutoka pwani hadi maziwani' },
    on: ['names', 'pl-dar', 'pl-tabora', 'pl-kigoma'], view: 'full', cam: COUNTRY, mood: 0.15, src: 'Central Line (Tanzania) (Wikipedia)',
    note: { en: 'The caravan road and the porters are illustrative: there were several routes, and the line on the map is a sketch.', sw: 'Njia ya misafara na wapagazi ni mfano tu: kulikuwa na njia kadhaa, na mstari kwenye ramani ni mchoro.' },
    beats: [
      { text: { en: 'Before any railway, goods crossed this land on foot. Caravans walked inland from the coast to Tabora, and on to Lake Tanganyika.', sw: 'Kabla ya reli yoyote, mizigo ilivuka nchi hii kwa miguu. Misafara ilitembea kutoka pwani kuingia bara hadi Tabora, na kuendelea hadi Ziwa Tanganyika.' }, on: ['caravan', 'porters'] },
      { text: { en: 'Then a railway was planned from Dar es Salaam.', sw: 'Kisha reli ilipangwa kutoka Dar es Salaam.' }, on: ['caravan'], interact: 'way' },
    ],
  },
  {
    id: 'central', name: { en: 'The Central Line', sw: 'Reli ya Kati' }, date: { en: '1905–1914', sw: '1905–1914' }, place: { en: 'German East Africa', sw: 'Afrika Mashariki ya Kijerumani' },
    on: ['names', 'pl-dar', 'pl-tabora', 'pl-kigoma'], view: 'full', cam: COUNTRY, mood: 0.2, src: 'Central Line (Tanzania) (Wikipedia)',
    note: { en: 'The line on the map is the Central Line as it runs today, traced from OpenStreetMap. The steam train is a generic model, drawn larger than life.', sw: 'Mstari kwenye ramani ni Reli ya Kati kama ilivyo leo, kutoka OpenStreetMap. Treni ya mvuke ni mfano wa jumla, imechorwa kubwa kuliko uhalisia.' },
    beats: [
      { text: { en: 'In 1905 a German company, the East African Railway Company, began building a railway west from Dar es Salaam. Its rails were one metre apart.', sw: 'Mwaka 1905 kampuni ya Kijerumani, East African Railway Company, ilianza kujenga reli kuelekea magharibi kutoka Dar es Salaam. Reli zake ziliachana kwa mita moja.' }, date: { en: '1905', sw: '1905' }, on: ['caravan'] },
      { text: { en: 'The railhead moved west a little at a time.', sw: 'Mwisho wa reli ulisogea magharibi kidogo kidogo.' }, on: ['railhead', 'pl-moro', 'pl-kilosa', 'pl-dodoma'], interact: 'lay' },
      { text: { en: 'In 1914 the line reached Kigoma, on Lake Tanganyika, just before the First World War.', sw: 'Mwaka 1914 reli ilifika Kigoma, kando ya Ziwa Tanganyika, muda mfupi kabla ya Vita vya Kwanza vya Dunia.' }, date: { en: '1914', sw: '1914' }, on: ['old'], cam: KIGOMA_C },
      { text: { en: 'Later, from 1923 to 1928, a branch was built north from Tabora to Mwanza, on Lake Victoria.', sw: 'Baadaye, kuanzia 1923 hadi 1928, tawi lilijengwa kuelekea kaskazini kutoka Tabora hadi Mwanza, kando ya Ziwa Viktoria.' }, date: { en: '1923–1928', sw: '1923–1928' }, on: ['old', 'old-mwanza', 'pl-mwanza'], cam: WEST },
      { text: { en: 'For about a hundred years, this metre-gauge line carried people and goods across the middle of the country. It still runs today.', sw: 'Kwa takriban miaka mia moja, reli hii ya geji ya mita ilibeba watu na mizigo katikati ya nchi. Bado inafanya kazi leo.' }, date: { en: '1914 to today', sw: '1914 hadi leo' }, on: ['old', 'old-mwanza', 'pl-mwanza', 'pl-moro', 'pl-dodoma'], cam: COUNTRY },
    ],
  },
  {
    id: 'why', name: { en: 'Why a new line?', sw: 'Kwa nini reli mpya?' }, date: { en: 'Today', sw: 'Leo' }, place: { en: 'Dar es Salaam', sw: 'Dar es Salaam' },
    on: ['pl-dar', 'station-dar', 'sgr', 'old'], view: 'full', cam: DAR_PORT, mood: 0.15, src: 'TRC: About SGR; Tanzania Standard Gauge Railway (Wikipedia)',
    note: { en: 'Speed and load are TRC’s figures, as given on trc.co.tz. The freight train is a generic model.', sw: 'Kasi na uzito ni takwimu za TRC, kama zilivyo kwenye trc.co.tz. Treni ya mizigo ni mfano wa jumla.' },
    beats: [
      { text: { en: 'The new line is built to a wider gauge: the distance between the rails.', sw: 'Reli mpya imejengwa kwa geji pana zaidi: umbali kati ya reli mbili.' }, interact: 'gauge' },
      { text: { en: 'A wider track takes bigger, heavier, faster trains.', sw: 'Njia pana zaidi inabeba treni kubwa, nzito na zenye kasi zaidi.' }, on: ['train-dar'], interact: 'speed' },
      { text: { en: 'And freight trains can carry far more than lorries.', sw: 'Na treni za mizigo zinaweza kubeba mengi zaidi kuliko malori.' }, on: ['freight'], interact: 'load' },
    ],
  },
  {
    id: 'pugu', name: { en: 'The first stone', sw: 'Jiwe la msingi' }, date: { en: '12 April 2017', sw: '12 Aprili 2017' }, place: { en: 'Pugu, outside Dar es Salaam', sw: 'Pugu, nje ya Dar es Salaam' },
    on: ['sgr'], view: 'full', cam: PUGU_C, mood: 0.15, src: 'TRC: About SGR; TRC: Dar es Salaam–Morogoro',
    note: { en: 'The stone is a generic model at Pugu station.', sw: 'Jiwe ni mfano wa jumla kwenye stesheni ya Pugu.' },
    beats: [
      { text: { en: 'On 12 April 2017, President John Magufuli laid the foundation stone for the new line at Pugu.', sw: 'Tarehe 12 Aprili 2017, Rais John Magufuli aliweka jiwe la msingi la reli mpya huko Pugu.' }, on: ['pl-pugu', 'stone'], fx: 'chime' },
      { text: { en: 'The line is built in sections. The first, Dar es Salaam to Morogoro, went to Yapı Merkezi from Turkey and Mota-Engil Africa from Portugal.', sw: 'Reli inajengwa kwa vipande. Cha kwanza, Dar es Salaam hadi Morogoro, kilipewa Yapı Merkezi ya Uturuki na Mota-Engil Africa ya Ureno.' }, on: ['pl-dar', 'pl-moro'], cam: CORRIDOR },
      { text: { en: 'Unlike the old line, the new one is electric. Trains take their power from wires overhead.', sw: 'Tofauti na reli ya zamani, mpya inatumia umeme. Treni zinapata nguvu kutoka nyaya zilizo juu.' }, on: ['pl-dar', 'pl-moro', 'old'], cam: CORRIDOR },
    ],
  },
  {
    id: 'ride', name: { en: 'The ride to Dodoma', sw: 'Safari ya Dodoma' }, date: { en: 'Today', sw: 'Leo' }, place: { en: 'Dar es Salaam to Dodoma', sw: 'Dar es Salaam hadi Dodoma' },
    on: ['sgr', 'pl-dar', 'pl-dodoma'], view: 'full', cam: CORRIDOR, mood: 0.1, src: 'TRC: Dar es Salaam–Morogoro; Tanzania Standard Gauge Railway (Wikipedia)',
    note: { en: 'The route and the stations are traced from OpenStreetMap. Heights are exaggerated ×3.', sw: 'Njia na stesheni zimetoka OpenStreetMap. Miinuko imekuzwa mara 3.' },
    beats: [
      { text: { en: 'Your turn to drive. The stations light up as you pass them.', sw: 'Zamu yako kuendesha. Stesheni zinawaka unapozipita.' }, on: ['train-drive', 'stations', 'station-dar', 'station-dodoma'], interact: 'drive' },
      { text: { en: 'Halfway, the line passes a mountain range.', sw: 'Nusu ya njia, reli inapita safu ya milima.' }, on: ['station-dar', 'station-dodoma'], cam: { at: [37.67, -6.9], dist: 130, az: 175, tilt: 40 }, interact: 'next' },
      { text: { en: 'Morogoro, under the Uluguru Mountains. The old line passes here too.', sw: 'Morogoro, chini ya Milima ya Uluguru. Reli ya zamani inapita hapa pia.' }, on: ['old', 'pl-moro'], cam: MORO_C },
      { text: { en: 'Beyond Kilosa, the line climbs from the coastal lowlands towards the central plateau.', sw: 'Baada ya Kilosa, reli inapanda kutoka nyanda za chini za pwani kuelekea uwanda wa kati.' }, on: ['pl-kilosa', 'pl-moro'], cam: KILOSA_C },
      { text: { en: 'Dodoma, the capital. Trains carry passengers from here to Dar es Salaam.', sw: 'Dodoma, makao makuu. Treni zinabeba abiria kutoka hapa hadi Dar es Salaam.' }, on: ['station-dodoma', 'pl-dodoma'], cam: DODOMA_C },
    ],
  },
  {
    id: 'building', name: { en: 'Still being built', sw: 'Bado inajengwa' }, date: { en: 'Today', sw: 'Leo' }, place: { en: 'Central and western Tanzania', sw: 'Tanzania ya kati na magharibi' },
    on: ['names', 'sgr', 'sgr-build', 'pl-dar', 'pl-dodoma', 'pl-tabora', 'pl-isaka', 'pl-mwanza', 'pl-kigoma'], view: 'full', cam: NETWORK, mood: 0.15, src: 'TRC: About SGR; TRC: Makutupora–Tabora; TRC: Tabora–Isaka; TRC: Isaka–Mwanza; Tanzania Standard Gauge Railway (Wikipedia)',
    note: { en: 'Lengths are TRC’s. Sections still being built are drawn from OpenStreetMap; from Tabora to Isaka and Kigoma they follow the old line and are approximate. The lines to Burundi and Rwanda are sketches.', sw: 'Urefu ni wa TRC. Vipande vinavyojengwa vimechorwa kutoka OpenStreetMap; kutoka Tabora hadi Isaka na Kigoma vinafuata reli ya zamani na ni takriban. Reli za kwenda Burundi na Rwanda ni michoro tu.' },
    beats: [
      { text: { en: 'West of Dodoma the work goes on: to Tabora, Isaka and Mwanza, and to Kigoma.', sw: 'Magharibi mwa Dodoma kazi inaendelea: hadi Tabora, Isaka na Mwanza, na hadi Kigoma.' }, interact: 'sections' },
      { text: { en: 'TRC plans a network of at least 2,561 km, linking the coast with Tanzania’s neighbours. Lines towards Burundi and Rwanda are planned.', sw: 'TRC inapanga mtandao wa angalau km 2,561, unaounganisha pwani na nchi jirani za Tanzania. Reli kuelekea Burundi na Rwanda zimepangwa.' }, on: ['sgr-plan'], cam: { at: [32.2, -4.2], dist: 1100, az: 0, tilt: 50 } },
    ],
  },
  {
    id: 'two', name: { en: 'Two railways', sw: 'Reli mbili' }, date: { en: '1905 to today', sw: '1905 hadi leo' }, place: { en: 'Tanzania', sw: 'Tanzania' },
    on: ['names', 'old', 'old-mwanza', 'sgr', 'sgr-build', 'pl-dar', 'pl-dodoma', 'pl-tabora', 'pl-mwanza', 'pl-kigoma'], view: 'full', cam: COUNTRY, sky: 'dawn', mood: 0.1, src: 'Central Line (Tanzania) (Wikipedia); TRC: About SGR',
    beats: [
      { text: { en: 'Two railways, more than a hundred years apart, following almost the same road from the coast.', sw: 'Reli mbili, zilizopishana kwa zaidi ya miaka mia moja, zinazofuata karibu njia ile ile kutoka pwani.' }, fx: 'rise' },
    ],
  },
  {
    id: 'question', name: { en: 'Your turn', sw: 'Zamu yako' }, date: { en: 'Think about it', sw: 'Fikiria' }, place: { en: '', sw: '' },
    on: ['names', 'old', 'sgr', 'sgr-build', 'pl-dar', 'pl-dodoma'], view: 'full', cam: INTRO, mood: 0.1, src: 'TRC: About SGR',
    beats: [{ text: question.q, interact: 'question' }],
  },
];
