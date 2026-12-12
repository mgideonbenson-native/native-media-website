/**
 * Dar es Salaam, capital of African liberation (1961–1994), as a short interactive story (/learn/dar-es-salaam-capital-of-liberation).
 * One or two short sentences per screen, in English and Kiswahili. `src` keys match the bibliography in src/data/learn/liberation.ts.
 * The Kiswahili is a first draft and should be checked by a native speaker.
 */
type T = { en: string; sw: string };
export type Beat = { text: T; date?: T; on?: string[]; view?: (string | [number, number])[] | 'full'; fx?: 'boom' | 'booms' | 'chime' | 'rise' | 'static' | 'gun'; interact?: 'movements' | 'track' | 'free' | 'question' };
export type Scene = { id: string; name: T; date: T; place: T; on: string[]; view: (string | [number, number])[] | 'full'; mood: number; src: string; note?: T; beats: Beat[] };

const AFRICA: [number, number][] = [[-17, 36], [51, -34.5]];
const SOUTH: [number, number][] = [[11, -3], [41, -34.8]];
const TZ: [number, number][] = [[29.4, -1.0], [40.6, -11.7]];
const DAR: [number, number][] = [[38.5, -6.1], [39.9, -7.5]];
const TAZ: [number, number][] = [[28.2, -6.0], [39.8, -14.6]];
const MORO: [number, number][] = [[36.9, -6.2], [39.7, -7.5]];

export const ui = {
  title: { en: 'Capital of Liberation', sw: 'Makao ya Ukombozi' },
  sub: { en: 'Dar es Salaam · 1961–1994', sw: 'Dar es Salaam · 1961–1994' },
  tagline: { en: 'How a young, poor country made its capital a home for Africa’s freedom movements. About 7 minutes, with sound.', sw: 'Jinsi nchi changa na maskini ilivyofanya mji wake mkuu kuwa makao ya vuguvugu za uhuru wa Afrika. Takriban dakika 7, pamoja na sauti.' },
  quoteNote: { en: 'Quotations are in their original English.', sw: 'Nukuu ziko kwa Kiingereza cha asili; Kiswahili kinatoa maana yake.' },
  // movements
  movQ: { en: 'Movements that worked from Tanzania. Tap each to see where it fought.', sw: 'Vuguvugu zilizofanya kazi kutoka Tanzania. Gusa kila moja kuona ilipigania wapi.' },
  movs: [
    { k: 'frelimo', n: 'FRELIMO', c: { en: 'Mozambique', sw: 'Msumbiji' }, ruler: { en: 'ruled by Portugal', sw: 'ikitawaliwa na Ureno' } },
    { k: 'mpla', n: 'MPLA', c: { en: 'Angola', sw: 'Angola' }, ruler: { en: 'ruled by Portugal', sw: 'ikitawaliwa na Ureno' } },
    { k: 'zapu', n: 'ZAPU', c: { en: 'Rhodesia (Zimbabwe)', sw: 'Rhodesia (Zimbabwe)' }, ruler: { en: 'white minority rule', sw: 'utawala wa wazungu wachache' } },
    { k: 'swapo', n: 'SWAPO', c: { en: 'South West Africa (Namibia)', sw: 'Afrika Kusini Magharibi (Namibia)' }, ruler: { en: 'ruled by South Africa', sw: 'ikitawaliwa na Afrika Kusini' } },
    { k: 'anc', n: 'ANC', c: { en: 'South Africa', sw: 'Afrika Kusini' }, ruler: { en: 'apartheid', sw: 'ubaguzi wa rangi' } },
  ],
  movDone: { en: 'All five were at the ANC’s conference in Morogoro, Tanzania, in 1969.', sw: 'Zote tano zilihudhuria mkutano wa ANC mjini Morogoro, Tanzania, mwaka 1969.' },
  // the railway
  trackHint: { en: 'Drag to lay the track.', sw: 'Buruta kutandika reli.' },
  trackYears: { en: '1970|1971|1972|1973|1974|1975', sw: '1970|1971|1972|1973|1974|1975' },
  trackDone: { en: '1,860 km, from Dar es Salaam to Kapiri Mposhi in Zambia. The first passenger train reached Dar es Salaam on 24 October 1975.', sw: 'Kilomita 1,860, kutoka Dar es Salaam hadi Kapiri Mposhi, Zambia. Treni ya kwanza ya abiria ilifika Dar es Salaam tarehe 24 Oktoba 1975.' },
  trackNote: { en: 'The route on the map is approximate.', sw: 'Njia kwenye ramani ni ya makadirio.' },
  // freedom timeline
  freeHint: { en: 'Drag through the years.', sw: 'Buruta katika miaka.' },
  freeYears: { en: '1974|1975|1976|1977|1978|1979|1980|1981|1982|1983|1984|1985|1986|1987|1988|1989|1990|1991|1992|1993|1994', sw: '1974|1975|1976|1977|1978|1979|1980|1981|1982|1983|1984|1985|1986|1987|1988|1989|1990|1991|1992|1993|1994' },
  freeDone: { en: 'By 1994, every country on this map was ruled by its own majority.', sw: 'Kufikia 1994, kila nchi kwenye ramani hii ilitawaliwa na wengi wake.' },
};

export const question = {
  q: { en: 'Why did a poor young country give so much to other people’s freedom?', sw: 'Kwa nini nchi changa na maskini ilitoa mengi hivyo kwa uhuru wa watu wengine?' },
  options: [
    { en: 'Principle: “Africa is not free” until all of it is free.', sw: 'Msimamo: “Afrika si huru” mpaka yote iwe huru.', src: 'Smith 1973, p. 88' },
    { en: 'Neighbours: to free Zambia and others from depending on white-ruled states.', sw: 'Majirani: kuikomboa Zambia na wengine kutoka kutegemea nchi zilizotawaliwa na wazungu.', src: 'Robinson & Shambaugh 1994, p. 287; Smith 1973, pp. 148–149' },
    { en: 'Ideas: Dar es Salaam was a meeting place for radicals from across the world.', sw: 'Mawazo: Dar es Salaam ilikuwa mahali pa kukutana kwa wanamapinduzi kutoka kote duniani.', src: 'Zeilig 2022' },
  ],
  answer: { en: 'Historians weigh all three, and also count the costs: lost aid, danger, and movements that did not always treat their rivals fairly. What do you think?', sw: 'Wanahistoria wanapima yote matatu, na pia wanahesabu gharama: misaada iliyopotea, hatari, na vuguvugu ambazo hazikuwatendea wapinzani wao haki kila mara. Wewe unaonaje?' },
};

export const scenes: Scene[] = [
  {
    id: 'uhuru', name: { en: 'A torch on the mountain', sw: 'Mwenge mlimani' }, date: { en: '9 December 1961', sw: '9 Desemba 1961' }, place: { en: 'Tanganyika', sw: 'Tanganyika' },
    on: ['names'], view: TZ, mood: 0.1, src: 'AllAfrica 2015; Tanzania National Symbols; Roberts 2021, p. 10',
    beats: [
      { text: { en: 'On the day Tanganyika became independent, a torch was lit on top of Kilimanjaro: a sign of hope that would shine across its borders.', sw: 'Siku ambayo Tanganyika ilipata uhuru, mwenge uliwashwa juu ya Mlima Kilimanjaro: ishara ya matumaini ambayo ingeangaza nje ya mipaka yake.' }, on: ['tz', 'torch', 'pl-kili'], fx: 'chime' },
      { text: { en: 'Its capital, Dar es Salaam, was a small port city. By 1967 about 273,000 people lived there.', sw: 'Mji wake mkuu, Dar es Salaam, ulikuwa mji mdogo wa bandari. Kufikia 1967 takriban watu 273,000 waliishi huko.' }, date: { en: '1960s', sw: 'Miaka ya 1960' }, on: ['tz', 'pl-dar', 'port'], view: DAR },
    ],
  },
  {
    id: 'unfree', name: { en: 'Africa is not free', sw: 'Afrika si huru' }, date: { en: '1963', sw: '1963' }, place: { en: 'Southern Africa', sw: 'Kusini mwa Afrika' },
    on: ['names', 'tz'], view: SOUTH, mood: 0.45, src: 'Wikipedia 2026d; Smith 1973, p. 88; Bjerk 2017, p. 62',
    beats: [
      { text: { en: 'To the south, millions still lived under Portugal’s colonies or white minority governments.', sw: 'Upande wa kusini, mamilioni bado waliishi chini ya makoloni ya Ureno au serikali za wazungu wachache.' }, on: ['unfree', 'names-south'] },
      { text: { en: 'In May 1963 Africa’s independent states founded the OAU. Nyerere told them: “Africa is not free; and therefore it is Africa which should take the necessary collective measures to free Africa.”', sw: 'Mwezi Mei 1963 nchi huru za Afrika zilianzisha OAU. Nyerere aliwaambia kwamba Afrika si huru, na kwa hiyo ni Afrika yenyewe inayopaswa kuchukua hatua za pamoja kuikomboa Afrika.' }, date: { en: 'May 1963', sw: 'Mei 1963' }, on: ['unfree', 'oau', 'pl-addis'], view: AFRICA },
      { text: { en: 'The OAU set up a Liberation Committee to support the freedom movements. Tanzania hosted it, in Dar es Salaam.', sw: 'OAU iliunda Kamati ya Ukombozi kusaidia vuguvugu za uhuru. Tanzania iliikaribisha, mjini Dar es Salaam.' }, on: ['unfree', 'committee', 'pl-dar', 'oau-arc'], view: AFRICA, fx: 'rise' },
    ],
  },
  {
    id: 'home', name: { en: 'A home in exile', sw: 'Makao ugenini' }, date: { en: '1962–1969', sw: '1962–1969' }, place: { en: 'Dar es Salaam', sw: 'Dar es Salaam' },
    on: ['names', 'tz', 'unfree', 'names-south'], view: SOUTH, mood: 0.3, src: 'Sunday World 2014; ANC 1969; ANC 1997',
    beats: [
      { text: { en: 'On 25 June 1962, three Mozambican groups met in Dar es Salaam and joined as one: FRELIMO, led by Eduardo Mondlane.', sw: 'Tarehe 25 Juni 1962, vikundi vitatu vya Msumbiji vilikutana Dar es Salaam na kuungana kuwa kimoja: FRELIMO, ikiongozwa na Eduardo Mondlane.' }, date: { en: '25 June 1962', sw: '25 Juni 1962' }, on: ['frelimo-hq', 'pl-dar'], view: DAR },
      { text: { en: 'Others came too.', sw: 'Wengine walikuja pia.' }, on: ['pl-dar', 'offices'], interact: 'movements' },
    ],
  },
  {
    id: 'war', name: { en: 'The struggle begins', sw: 'Mapambano yaanza' }, date: { en: '1964', sw: '1964' }, place: { en: 'Mozambique', sw: 'Msumbiji' },
    on: ['names', 'tz', 'unfree', 'names-south'], view: [[33, -8], [41.5, -15]], mood: 0.65, src: 'Wikipedia 2026d',
    beats: [
      { text: { en: 'In September 1964 FRELIMO began its armed struggle in northern Mozambique, just across the Ruvuma river from Tanzania.', sw: 'Mwezi Septemba 1964 FRELIMO ilianza mapambano ya silaha kaskazini mwa Msumbiji, ng’ambo ya Mto Ruvuma kutoka Tanzania.' }, on: ['ruvuma', 'struggle'], fx: 'booms' },
    ],
  },
  {
    id: 'cost', name: { en: 'The price', sw: 'Gharama' }, date: { en: '1965', sw: '1965' }, place: { en: 'Dar es Salaam', sw: 'Dar es Salaam' },
    on: ['names', 'tz', 'unfree', 'names-south'], view: [[24, -4], [41, -23]], mood: 0.5, src: 'Smith 1973, pp. 146–149; Bjerk 2017, p. 80',
    beats: [
      { text: { en: 'In November 1965 Rhodesia’s white minority government declared independence. Nyerere demanded that Britain stop it.', sw: 'Mwezi Novemba 1965 serikali ya wazungu wachache ya Rhodesia ilijitangazia uhuru. Nyerere aliitaka Uingereza iizuie.' }, date: { en: 'November 1965', sw: 'Novemba 1965' }, on: ['rhodesia'] },
      { text: { en: 'When Britain did not, Tanzania broke off relations with it in December 1965, and lost British aid. It still helped airlift oil to Zambia, which Rhodesia had cut off.', sw: 'Uingereza ilipokataa, Tanzania ilivunja uhusiano nayo Desemba 1965, na ikapoteza misaada ya Uingereza. Bado ilisaidia kusafirisha mafuta kwa ndege hadi Zambia, ambayo Rhodesia ilikuwa imeikatia.' }, date: { en: 'December 1965', sw: 'Desemba 1965' }, on: ['rhodesia', 'aid-cut', 'oil'] },
    ],
  },
  {
    id: 'mondlane', name: { en: 'A bomb in a book', sw: 'Bomu ndani ya kitabu' }, date: { en: '3 February 1969', sw: '3 Februari 1969' }, place: { en: 'Dar es Salaam', sw: 'Dar es Salaam' },
    on: ['names', 'tz', 'pl-dar', 'dim'], view: DAR, mood: 0.8, src: 'Almada 2009; Roberts 2017',
    note: { en: 'Responsibility for the killing is disputed.', sw: 'Nani alihusika na mauaji haya kunabishaniwa.' },
    beats: [
      { text: { en: 'On 3 February 1969 a parcel reached Eduardo Mondlane in Dar es Salaam. Inside a book was a bomb. It killed him.', sw: 'Tarehe 3 Februari 1969 kifurushi kilimfikia Eduardo Mondlane mjini Dar es Salaam. Ndani ya kitabu kulikuwa na bomu. Lilimuua.' }, on: ['mondlane'], fx: 'boom' },
      { text: { en: 'Who sent it is still disputed: suspects include his rivals in FRELIMO, Tanzanian politicians and Portugal’s secret police.', sw: 'Nani alilituma bado kunabishaniwa: washukiwa ni pamoja na wapinzani wake ndani ya FRELIMO, wanasiasa wa Tanzania na polisi wa siri wa Ureno.' }, on: ['mondlane'] },
    ],
  },
  {
    id: 'morogoro', name: { en: 'Morogoro', sw: 'Morogoro' }, date: { en: 'April 1969', sw: 'Aprili 1969' }, place: { en: 'Morogoro', sw: 'Morogoro' },
    on: ['names', 'tz', 'pl-dar', 'pl-moro'], view: MORO, mood: 0.35, src: 'ANC 1969; ANC 1997',
    beats: [
      { text: { en: 'South Africa’s banned ANC set up its first headquarters in exile at Morogoro, west of Dar es Salaam.', sw: 'ANC ya Afrika Kusini, iliyokuwa imepigwa marufuku, iliweka makao makuu yake ya kwanza ugenini Morogoro, magharibi mwa Dar es Salaam.' }, on: ['anc-moro'] },
      { text: { en: 'In April 1969 it held a conference there, opened by the OAU Liberation Committee. Oliver Tambo closed it: “Close Ranks and Intensify the Armed Struggle!”', sw: 'Mwezi Aprili 1969 ilifanya mkutano huko, uliofunguliwa na Kamati ya Ukombozi ya OAU. Oliver Tambo aliufunga akisema: “Tushikamane na Tuzidishe Mapambano ya Silaha!”' }, on: ['anc-moro', 'conference'], fx: 'rise' },
    ],
  },
  {
    id: 'tazara', name: { en: 'The freedom railway', sw: 'Reli ya Uhuru' }, date: { en: '1970–1975', sw: '1970–1975' }, place: { en: 'Tanzania and Zambia', sw: 'Tanzania na Zambia' },
    on: ['names', 'tz', 'zambia', 'pl-dar', 'pl-kapiri', 'unfree', 'names-south'], view: TAZ, mood: 0.25, src: 'Robinson & Shambaugh 1994, p. 287; Monson 2009, pp. 33, 58; Brautigam 2010, p. 40; Hall & Peyman 1976, pp. 138–139; NYT 1975',
    beats: [
      { text: { en: 'Landlocked Zambia sent its copper to the sea through white-ruled Rhodesia and South Africa. Tanzania, Zambia and China agreed to build a railway to Dar es Salaam instead.', sw: 'Zambia, isiyo na bahari, ilisafirisha shaba yake hadi baharini kupitia Rhodesia na Afrika Kusini zilizotawaliwa na wazungu. Tanzania, Zambia na China zilikubaliana kujenga reli hadi Dar es Salaam badala yake.' }, on: ['copper'], view: SOUTH },
      { text: { en: 'About 50,000 Chinese and 60,000 Africans worked on it. It was China’s largest foreign aid project at the time.', sw: 'Takriban Wachina 50,000 na Waafrika 60,000 walifanya kazi ya kuijenga. Ulikuwa mradi mkubwa zaidi wa misaada wa China nje ya nchi wakati huo.' }, on: ['workers'] },
      { text: { en: 'Lay the line.', sw: 'Tandika reli.' }, on: ['track'], interact: 'track' },
    ],
  },
  {
    id: 'ideas', name: { en: 'A city of ideas', sw: 'Mji wa mawazo' }, date: { en: '1966–1974', sw: '1966–1974' }, place: { en: 'University of Dar es Salaam', sw: 'Chuo Kikuu cha Dar es Salaam' },
    on: ['names', 'tz', 'pl-dar'], view: DAR, mood: 0.15, src: 'Harisch 2018; Zeilig 2022; SNCC Digital Gateway; Said 1974, p. 3',
    beats: [
      { text: { en: 'Students and teachers came from across Africa and the world. The Guyanese historian Walter Rodney taught at the university and wrote How Europe Underdeveloped Africa, published in 1972.', sw: 'Wanafunzi na walimu walikuja kutoka kote Afrika na duniani. Mwanahistoria wa Guyana, Walter Rodney, alifundisha chuoni na akaandika kitabu How Europe Underdeveloped Africa, kilichochapishwa mwaka 1972.' }, date: { en: '1966–1974', sw: '1966–1974' }, on: ['rodney'] },
      { text: { en: 'His biographer calls Tanzania then “the radical capital, at that point, of the continent”.', sw: 'Mwandishi wa wasifu wake anaiita Tanzania ya wakati huo “makao makuu ya fikra za kimapinduzi” barani.' }, on: ['rodney'] },
      { text: { en: 'In June 1974 the Sixth Pan-African Congress met at the university: the first ever held in Africa. Nyerere opened it.', sw: 'Mwezi Juni 1974 Mkutano wa Sita wa Umajumui wa Afrika ulifanyika chuoni hapo: wa kwanza kufanyika barani Afrika. Nyerere aliufungua.' }, date: { en: '19–27 June 1974', sw: '19–27 Juni 1974' }, on: ['pac'], fx: 'chime' },
    ],
  },
  {
    id: 'somafco', name: { en: 'A school in exile', sw: 'Shule ugenini' }, date: { en: '1978–1992', sw: '1978–1992' }, place: { en: 'Mazimbu, Morogoro', sw: 'Mazimbu, Morogoro' },
    on: ['names', 'tz', 'pl-moro', 'pl-dar'], view: MORO, mood: 0.2, src: 'Maaba 2004, pp. 289–292; Morrow et al. 2004, p. 11',
    beats: [
      { text: { en: 'After the 1976 Soweto uprising, many young South Africans fled into exile. On land given by Tanzania at Mazimbu, the ANC built a school for them in 1978.', sw: 'Baada ya maandamano ya Soweto ya 1976, vijana wengi wa Afrika Kusini walikimbilia uhamishoni. Kwenye ardhi iliyotolewa na Tanzania huko Mazimbu, ANC iliwajengea shule mwaka 1978.' }, date: { en: '1978', sw: '1978' }, on: ['school', 'soweto-arc'], view: SOUTH },
      { text: { en: 'About four in five of its builders were Tanzanians, and Tanzania’s army guarded it. It taught until 1992.', sw: 'Takriban wanne kati ya kila watano wa wajenzi wake walikuwa Watanzania, na jeshi la Tanzania liliilinda. Ilifundisha hadi 1992.' }, on: ['school', 'builders'] },
    ],
  },
  {
    id: 'free', name: { en: 'One by one', sw: 'Moja baada ya nyingine' }, date: { en: '1975–1994', sw: '1975–1994' }, place: { en: 'Southern Africa', sw: 'Kusini mwa Afrika' },
    on: ['names', 'tz', 'unfree', 'names-south', 'pl-dar'], view: SOUTH, mood: 0.3, src: 'Arnold 2010, pp. 126–127; Wikipedia 2026d; Bjerk 2017, pp. 110–111',
    beats: [
      { text: { en: 'From 1975 Nyerere chaired the Frontline States, the neighbours who stood against white minority rule.', sw: 'Kuanzia 1975 Nyerere aliongoza Nchi za Mstari wa Mbele, majirani waliosimama dhidi ya utawala wa wazungu wachache.' }, date: { en: '1975', sw: '1975' }, on: ['frontline'] },
      { text: { en: 'Watch the map change.', sw: 'Tazama ramani ikibadilika.' }, on: ['freeflags'], interact: 'free' },
      { text: { en: 'In 1994 Nelson Mandela became South Africa’s first democratically elected president. The Frontline States’ work was done.', sw: 'Mwaka 1994 Nelson Mandela akawa rais wa kwanza wa Afrika Kusini kuchaguliwa kidemokrasia. Kazi ya Nchi za Mstari wa Mbele ilikuwa imekamilika.' }, date: { en: '1994', sw: '1994' }, on: ['all-free', 'mandela'], fx: 'chime' },
    ],
  },
  {
    id: 'question', name: { en: 'Your turn', sw: 'Zamu yako' }, date: { en: 'Think about it', sw: 'Fikiria' }, place: { en: '', sw: '' },
    on: ['names', 'tz', 'all-free', 'dim'], view: SOUTH, mood: 0.1, src: 'Smith 1973, p. 88; Zeilig 2022; Benzane',
    beats: [{ text: question.q, interact: 'question' }],
  },
];
