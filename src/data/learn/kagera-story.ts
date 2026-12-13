/**
 * The Kagera War as a short interactive story (/learn/kagera-war).
 * One or two short sentences per screen, in English and Kiswahili. Facts come from src/data/learn/kagera-war.ts,
 * where each is tied to a published source; `src` here uses the same bibliography keys.
 * The Kiswahili is a first draft and should be checked by a native speaker.
 *
 * `on` lists the map layers shown for a screen (see the page for layer ids). `view` lists the places the map frames:
 * a place id, or [lon, lat]. 'full' frames the whole map.
 */
type T = { en: string; sw: string };
export type Interact = 'border' | 'radio' | 'lukaya' | 'question';
export type Beat = { text: T; date?: T; on?: string[]; view?: (string | [number, number])[] | 'full'; close?: boolean; fx?: 'boom' | 'booms' | 'static' | 'chime' | 'rise'; interact?: Interact };
export type Scene = { id: string; name: T; date: T; place: T; on: string[]; view: (string | [number, number])[] | 'full'; mood: number; src: string; note?: T; beats: Beat[] };

export const ui = {
  title: { en: 'The Kagera War', sw: 'Vita vya Kagera' },
  sub: { en: 'North-western Tanzania · October 1978', sw: 'Kaskazini-magharibi mwa Tanzania · Oktoba 1978' },
  tagline: { en: 'Two neighbours, one disputed river, and a war that ended a dictatorship. About 6 minutes, with sound.', sw: 'Majirani wawili, mto mmoja wenye mgogoro, na vita vilivyomaliza udikteta. Takriban dakika 6, pamoja na sauti.' },
  begin: { en: 'Begin', sw: 'Anza' },
  hint: { en: 'Tap or press space to continue. Swipe or press ← to go back.', sw: 'Gusa au bonyeza space kuendelea. Telezesha au bonyeza ← kurudi.' },
  next: { en: 'Next', sw: 'Endelea' },
  back: { en: 'Back', sw: 'Rudi' },
  sound: { en: 'Sound', sw: 'Sauti' },
  source: { en: 'Source', sw: 'Chanzo' },
  close: { en: 'Close the story', sw: 'Funga hadithi' },
  translation: { en: '', sw: 'Tafsiri ya Kiswahili bado inakaguliwa.' },
  // interactions
  dragBorder: { en: 'Drag the border down to the river', sw: 'Buruta mpaka hadi mtoni' },
  borderDone: { en: 'of Tanzania: the Kagera Salient.', sw: 'za ardhi ya Tanzania: ukanda wa Kagera (Kagera Salient).' },
  tune: { en: 'Choose a station', sw: 'Chagua kituo' },
  moveBrigade: { en: 'Move the 208th Brigade', sw: 'Isogeze Brigedi ya 208' },
  dragBrigade: { en: 'Drag the orange brigade to the circle behind the enemy, or use the button.', sw: 'Buruta brigedi ya rangi ya chungwa hadi kwenye duara nyuma ya adui, au tumia kitufe.' },
  approx: { en: 'Positions are approximate.', sw: 'Mahali ni kwa makadirio.' },
  // ending
  endTitle: { en: 'Go deeper', sw: 'Jifunze zaidi' },
  endText: { en: 'Sources, the competing accounts of how the war began, key people, a quiz and questions to explore.', sw: 'Vyanzo, simulizi tofauti za jinsi vita vilivyoanza, watu muhimu, maswali ya kujipima na maswali ya kutafakari.' },
  deeper: { en: 'Go deeper', sw: 'Jifunze zaidi' },
  again: { en: 'Watch again', sw: 'Tazama tena' },
  more: { en: 'More from African Intelligence: Learn', sw: 'Zaidi kutoka African Intelligence: Learn' },
  share: { en: 'Share', sw: 'Shiriki' },
  copied: { en: 'Link copied.', sw: 'Kiungo kimenakiliwa.' },
};

export const radio = {
  ug: {
    name: { en: 'Radio Uganda', sw: 'Radio Uganda' }, freq: 'MW 1 Nov 1978',
    text: { en: '1 November 1978. Radio Uganda announces the “liberation” of the Kagera Salient. The Kagera River, it says, is now the border.', sw: '1 Novemba 1978. Radio Uganda inatangaza “ukombozi” wa ukanda wa Kagera. Inasema Mto Kagera sasa ndio mpaka.' },
    src: 'Avirgan & Honey 1983, p. 62',
  },
  tz: {
    name: { en: 'Radio Tanzania', sw: 'Radio Tanzania' }, freq: 'MW 2 Nov 1978',
    text: { en: '2 November 1978. President Nyerere declares war: “We have the reason, we have the resources, and we have the will to fight him.”', sw: '2 Novemba 1978. Rais Nyerere anatangaza vita, akisema Tanzania ina sababu, ina uwezo na ina nia ya kumpiga Amin.' },
    src: 'Kamazima 2004, p. 167; Moshiro 1990, p. 28',
  },
};

export const question = {
  q: { en: 'Why did Tanzania win?', sw: 'Kwa nini Tanzania ilishinda?' },
  options: [
    { en: 'Tanzanians united to defend their country.', sw: 'Watanzania waliungana kulinda nchi yao.', src: 'Aminzade 2013, p. 200' },
    { en: 'Amin’s army was already falling apart.', sw: 'Jeshi la Amin lilikuwa tayari linasambaratika.', src: 'Lamb 1979; Abaho 2009' },
    { en: 'Better weapons and tactics, like rocket launchers.', sw: 'Silaha na mbinu bora, kama virusha-roketi.', src: 'Abaho 2009; Thom 1988, p. 55' },
  ],
  answer: { en: 'Historians point to all three. Which mattered most is still debated. What do you think, and why?', sw: 'Wanahistoria wanataja yote matatu. Lipi lilikuwa muhimu zaidi bado linajadiliwa. Wewe unaonaje, na kwa nini?' },
};

export const scenes: Scene[] = [
  {
    id: 'neighbours', name: { en: 'Two neighbours', sw: 'Majirani wawili' }, date: { en: '1971', sw: '1971' }, place: { en: 'Lake Victoria', sw: 'Ziwa Victoria' },
    on: ['names'], view: 'full', mood: 0, src: 'Roberts 2017, p. 155',
    beats: [
      { text: { en: 'Two neighbours on Lake Victoria: Tanzania and Uganda.', sw: 'Majirani wawili kando ya Ziwa Victoria: Tanzania na Uganda.' }, on: ['hl-tz', 'hl-ug', 'africa'], view: [[-17, 36], [51, -34.5]] },
      { text: { en: 'In 1971 Idi Amin seized power in Uganda in a military coup.', sw: 'Mwaka 1971 Idi Amin alitwaa madaraka Uganda kwa mapinduzi ya kijeshi.' }, on: ['hl-ug', 'pl-kampala', 'coup'], view: ['kampala', 'masaka', 'jinja', 'mbarara', 'lira'] },
      { text: { en: 'Tanzania’s President, Julius Nyerere, refused to recognise him. He gave the man Amin had overthrown, Milton Obote, a home in Tanzania.', sw: 'Rais wa Tanzania, Julius Nyerere, alikataa kumtambua. Akampa hifadhi Tanzania mtu aliyepinduliwa na Amin, Milton Obote.' }, on: ['hl-tz'] },
    ],
  },
  {
    id: 'border', name: { en: 'A line on a map', sw: 'Mstari kwenye ramani' }, date: { en: 'The border', sw: 'Mpaka' }, place: { en: 'Kagera', sw: 'Kagera' },
    on: ['names', 'border1', 'pl-bukoba', 'pl-mutukula'], view: [[30.85, -0.85], [31.85, -1.4]], mood: 0.1, src: 'Darnton 1978a',
    beats: [
      { text: { en: 'Colonial officials drew the border as a straight line, along 1° south.', sw: 'Maafisa wa kikoloni walichora mpaka kama mstari ulionyooka, kwenye latitudo 1° kusini.' } },
      { text: { en: 'About 29 km further south flows the Kagera River. Amin said the river should be the border.', sw: 'Takriban kilomita 29 kusini zaidi unatiririka Mto Kagera. Amin alidai mto huo ndio uwe mpaka.' }, on: ['river'] },
      { text: { en: 'Drag the border down to the river to see the land he wanted.', sw: 'Buruta mpaka hadi mtoni uone ardhi aliyoitaka.' }, on: ['river', 'drag'], interact: 'border' },
    ],
  },
  {
    id: 'strain', name: { en: 'A country in crisis', sw: 'Nchi katika mgogoro' }, date: { en: '1977–1978', sw: '1977–1978' }, place: { en: 'Uganda', sw: 'Uganda' },
    on: ['names', 'hl-ug', 'pl-kampala'], view: ['kampala', 'masaka', 'jinja', 'mbarara', 'lira', 'arua'], mood: 0.3, src: 'Roberts 2017, pp. 155–156; Mambo & Schofield 2007, pp. 312–313',
    beats: [
      { text: { en: 'By 1978 Amin’s Uganda was in crisis: a broken economy, killings of opponents, and a split inside his own army.', sw: 'Kufikia 1978 Uganda ya Amin ilikuwa katika mgogoro: uchumi ulioporomoka, mauaji ya wapinzani, na mgawanyiko ndani ya jeshi lake.' } },
      { text: { en: 'Exactly how the war started is still argued about. But in October 1978, the guns began.', sw: 'Jinsi vita vilivyoanza hasa bado kunabishaniwa. Lakini mwezi Oktoba 1978, milio ya bunduki ilianza.' }, fx: 'boom' },
    ],
  },
  {
    id: 'invasion', name: { en: 'Invasion', sw: 'Uvamizi' }, date: { en: '18 October 1978', sw: '18 Oktoba 1978' }, place: { en: 'Kagera', sw: 'Kagera' },
    on: ['names', 'border1', 'river', 'pl-bukoba', 'pl-mutukula', 'pl-kyaka'], view: [[30.85, -0.85], [31.9, -1.45]], mood: 0.7, src: 'Avirgan & Honey 1983, pp. 54, 61–62; Rice 2003, p. 11',
    beats: [
      { text: { en: 'Ugandan jets bomb Bukoba. The damage is small, but the town panics.', sw: 'Ndege za kivita za Uganda zinashambulia Bukoba kwa mabomu. Uharibifu ni mdogo, lakini mji unaingiwa na hofu.' }, on: ['boom-bukoba', 'jets'], fx: 'booms' },
      { text: { en: 'About 3,000 Ugandan soldiers cross the border with tanks.', sw: 'Takriban askari 3,000 wa Uganda wanavuka mpaka wakiwa na vifaru.' }, date: { en: '30 October 1978', sw: '30 Oktoba 1978' }, on: ['inv', 'ug-col'], fx: 'booms' },
      { text: { en: 'They take everything up to the river. About 1,500 Tanzanian civilians are killed.', sw: 'Wanateka eneo lote hadi mtoni. Takriban raia 1,500 wa Tanzania wanauawa.' }, date: { en: '30 October 1978', sw: '30 Oktoba 1978' }, on: ['inv', 'sal-ug', 'ug-col'] },
      { text: { en: 'Uganda declares the river its new border.', sw: 'Uganda inatangaza kwamba mto huo sasa ni mpaka wake mpya.' }, date: { en: '1 November 1978', sw: '1 Novemba 1978' }, on: ['sal-ug', 'newborder', 'ug-flag'] },
    ],
  },
  {
    id: 'radio', name: { en: 'On the airwaves', sw: 'Hewani' }, date: { en: '1–2 November 1978', sw: '1–2 Novemba 1978' }, place: { en: 'Kampala and Dar es Salaam', sw: 'Kampala na Dar es Salaam' },
    on: ['names', 'sal-ug', 'newborder', 'dim', 'towers', 'pl-kampala', 'pl-dar'], view: ['kampala', 'dar'], mood: 0.5, src: 'Avirgan & Honey 1983, p. 62; Kamazima 2004, p. 167; Moshiro 1990, p. 28',
    beats: [
      { text: { en: 'Both sides fight on the radio too. Tune in to hear each one.', sw: 'Pande zote mbili zinapigana pia kupitia redio. Sikiliza kila upande.' }, interact: 'radio' },
    ],
  },
  {
    id: 'mobilise', name: { en: 'A nation mobilises', sw: 'Taifa lajiandaa' }, date: { en: 'November 1978', sw: 'Novemba 1978' }, place: { en: 'Tanzania', sw: 'Tanzania' },
    on: ['names', 'sal-ug', 'newborder', 'hl-tz', 'pl-kyaka', 'pl-mwanza'], view: [[30.6, -0.6], [34.6, -3.6]], mood: 0.6, src: 'Lupogo 2001, p. 83; Cooper & Fontanellaz 2015, p. 27; Avirgan & Honey 1983, pp. 63–67',
    beats: [
      { text: { en: 'Tanzania mobilises. In a few weeks its forces grow from under 40,000 to over 150,000.', sw: 'Tanzania inajiandaa kwa vita. Ndani ya wiki chache, majeshi yake yanaongezeka kutoka chini ya 40,000 hadi zaidi ya 150,000.' }, on: ['mob', 'tz-songea', 'tz-tabora', 'pl-songea', 'pl-tabora', 'pl-dar'], view: ['kyaka', 'songea', 'dar', 'bukoba'], fx: 'rise' },
      { text: { en: 'Mozambique sends 800 soldiers to help. They are flown to Tanzania.', sw: 'Msumbiji inatuma askari 800 kusaidia. Wanasafirishwa kwa ndege hadi Tanzania.' }, on: ['c-MOZ', 'moz-plane'], view: ['kyaka', [41, -10.5], [32.5, -26.9]] },
    ],
  },
  {
    id: 'retake', name: { en: 'Kagera retaken', sw: 'Kagera yarejeshwa' }, date: { en: '19–23 November 1978', sw: '19–23 Novemba 1978' }, place: { en: 'Kagera River', sw: 'Mto Kagera' },
    on: ['names', 'border1', 'river', 'pl-kyaka', 'pl-mutukula', 'pl-bukoba'], view: [[30.85, -0.85], [31.9, -1.45]], mood: 0.7, src: 'Avirgan & Honey 1983, p. 68; Lubega 2014a; Cooper & Fontanellaz 2015, p. 28',
    beats: [
      { text: { en: 'Tanzanian engineers bridge the river. Three brigades cross.', sw: 'Wahandisi wa Tanzania wanajenga daraja la muda mtoni. Brigedi tatu zinavuka.' }, on: ['sal-ug', 'retake', 'bridge', 'tz-cross'], fx: 'booms' },
      { text: { en: 'By January, every Ugandan soldier has been driven out of Kagera. Tanzanian rocket launchers pound the border.', sw: 'Kufikia Januari, kila askari wa Uganda amefukuzwa Kagera. Virusha-roketi vya Tanzania vinashambulia mpakani.' }, date: { en: 'January 1979', sw: 'Januari 1979' }, on: ['sal-tz', 'retake', 'rockets'], fx: 'booms' },
    ],
  },
  {
    id: 'south', name: { en: 'Into Uganda', sw: 'Kuingia Uganda' }, date: { en: 'February 1979', sw: 'Februari 1979' }, place: { en: 'Southern Uganda', sw: 'Kusini mwa Uganda' },
    on: ['names', 'sal-tz', 'retake', 'pl-mutukula'], view: ['mutukula', 'masaka', 'mbarara', 'lukaya'], mood: 0.7, src: 'Avirgan & Honey 1983, pp. 77–86',
    beats: [
      { text: { en: 'Amin will not drop his claim, and Africa’s regional body, the OAU, does not condemn him. Nyerere decides to go further.', sw: 'Amin hataki kuacha madai yake, na Umoja wa Nchi Huru za Afrika (OAU) haumlaani. Nyerere anaamua kwenda mbele zaidi.' } },
      { text: { en: 'Tanzanian troops and Ugandan exiles take Masaka and Mbarara.', sw: 'Askari wa Tanzania pamoja na Waganda waliokuwa uhamishoni wanateka Masaka na Mbarara.' }, on: ['south', 'pl-masaka', 'pl-mbarara', 'tz-south'], fx: 'booms' },
    ],
  },
  {
    id: 'libya', name: { en: 'Libya joins in', sw: 'Libya yaingilia' }, date: { en: 'March 1979', sw: 'Machi 1979' }, place: { en: 'Entebbe', sw: 'Entebbe' },
    on: ['names', 'sal-tz', 'retake', 'south', 'pl-masaka', 'pl-mbarara', 'pl-entebbe', 'pl-kampala'], view: ['masaka', 'kampala', 'entebbe', [32.4, 1.6]], mood: 0.8, src: 'Avirgan & Honey 1983, p. 90; Pollack 2004, p. 374',
    beats: [
      { text: { en: 'Amin’s ally, Libya’s leader Muammar Gaddafi, flies in more than 1,000 troops.', sw: 'Mshirika wa Amin, kiongozi wa Libya Muammar Gaddafi, anaingiza zaidi ya askari 1,000 kwa ndege.' }, on: ['libya', 'c-LBY', 'libya-planes'], view: [[9.5, 33.2], [33.5, -0.6]], fx: 'rise' },
    ],
  },
  {
    id: 'lukaya', name: { en: 'The Battle of Lukaya', sw: 'Mapigano ya Lukaya' }, date: { en: '10 March 1979', sw: '10 Machi 1979' }, place: { en: 'Lukaya', sw: 'Lukaya' },
    on: ['names', 'pl-masaka', 'pl-lukaya', 'swamp', 'lk-enemy', 'lk-201'], view: ['masaka', 'lukaya', [31.45, 0.28], [32.05, 0.05]], mood: 0.9, src: 'Avirgan & Honey 1983, pp. 90–91; Mzirai 1980, p. 67', note: { en: 'Positions are approximate.', sw: 'Mahali ni kwa makadirio.' },
    beats: [
      { text: { en: 'At Lukaya, Ugandan and Libyan forces push the Tanzanians back with rockets and tanks.', sw: 'Huko Lukaya, majeshi ya Uganda na Libya yanawasukuma nyuma Watanzania kwa roketi na vifaru.' }, on: ['lk-push'], fx: 'booms' },
      { text: { en: 'Overnight, Tanzania’s 208th Brigade marches round behind them. Drag it into position.', sw: 'Usiku, Brigedi ya 208 ya Tanzania inazunguka nyuma yao. Iburute hadi mahali pake.' }, date: { en: 'Night, 10–11 March 1979', sw: 'Usiku, 10–11 Machi 1979' }, on: ['lk-208', 'lk-target'], interact: 'lukaya' },
      { text: { en: 'Attacked from the front and from behind, they break. It is the largest battle of the war.', sw: 'Wakishambuliwa mbele na nyuma, wanasambaratika. Haya ndiyo mapigano makubwa zaidi ya vita hivi.' }, date: { en: '11 March 1979', sw: '11 Machi 1979' }, on: ['lk-208-done', 'lk-break'], fx: 'booms', view: ['masaka', 'lukaya', [31.93, -0.02]], close: true },
    ],
  },
  {
    id: 'moshi', name: { en: 'A government in waiting', sw: 'Serikali ya kusubiri' }, date: { en: '24–26 March 1979', sw: '24–26 Machi 1979' }, place: { en: 'Moshi, Tanzania', sw: 'Moshi, Tanzania' },
    on: ['names', 'sal-tz', 'retake', 'south', 'lk-route', 'moshi', 'unlf-flag', 'pl-masaka', 'pl-lukaya'], view: [[30.4, 1.0], [37.4, -3.4]], mood: 0.3, src: 'Avirgan & Honey 1983, pp. 96, 110–117',
    beats: [
      { text: { en: 'Nyerere pauses the advance. In Moshi, Ugandan exiles form a government-in-waiting: the Uganda National Liberation Front.', sw: 'Nyerere anasimamisha mashambulizi kwa muda. Mjini Moshi, Waganda waliokuwa uhamishoni wanaunda serikali ya kusubiri: Uganda National Liberation Front (UNLF).' } },
    ],
  },
  {
    id: 'kampala', name: { en: 'The fall of Kampala', sw: 'Kuanguka kwa Kampala' }, date: { en: '7 April 1979', sw: '7 Aprili 1979' }, place: { en: 'Kampala', sw: 'Kampala' },
    on: ['names', 'south', 'lk-route', 'pl-masaka', 'pl-lukaya', 'pl-entebbe', 'pl-kampala'], view: ['lukaya', 'entebbe', 'kampala', 'mpigi'], mood: 0.8, src: 'Avirgan & Honey 1983, pp. 121–123, 146; Pollack 2004, p. 372; Roberts 2017, p. 163; Lubega 2014a',
    beats: [
      { text: { en: 'Tanzanian troops take Entebbe, cutting Amin off from Libyan help.', sw: 'Askari wa Tanzania wanateka Entebbe, wakimkatia Amin msaada wa Libya.' }, on: ['to-entebbe', 'tz-entebbe'], fx: 'booms' },
      { text: { en: 'Kampala falls. On Radio Uganda, the rebels announce that Amin’s government is overthrown.', sw: 'Kampala inaanguka. Kupitia Radio Uganda, waasi wanatangaza kwamba serikali ya Amin imepinduliwa.' }, date: { en: '11 April 1979', sw: '11 Aprili 1979' }, on: ['to-entebbe', 'to-kampala', 'kampala-glow', 'tz-kampala'], fx: 'chime' },
      { text: { en: 'Amin flees, first to Libya, then to Saudi Arabia. Ugandans remember this as their Liberation War.', sw: 'Amin anakimbia, kwanza Libya, kisha Saudi Arabia. Waganda wanaikumbuka kama Vita vyao vya Ukombozi.' }, date: { en: 'April 1979', sw: 'Aprili 1979' }, on: ['c-LBY', 'c-SAU', 'amin-flight'], view: [[10, 33.5], [50, -1]] },
    ],
  },
  {
    id: 'end', name: { en: 'The end of the war', sw: 'Mwisho wa vita' }, date: { en: '3 June 1979', sw: '3 Juni 1979' }, place: { en: 'The Sudan border', sw: 'Mpaka wa Sudan' },
    on: ['names', 'south', 'lk-route', 'to-entebbe', 'to-kampala', 'north', 'pl-kampala', 'pl-jinja', 'pl-lira', 'pl-karuma', 'pl-arua'], view: ['kampala', 'arua', 'lira', [32.0, 3.7]], mood: 0.4, src: 'Avirgan & Honey 1983, pp. 155, 180, 192–196',
    beats: [
      { text: { en: 'Through April and May, Tanzanian troops push north across Uganda.', sw: 'Katika Aprili na Mei, askari wa Tanzania wanasonga kaskazini kote Uganda.' }, date: { en: 'April–May 1979', sw: 'Aprili–Mei 1979' } },
      { text: { en: 'They reach the Sudan border. The war is over.', sw: 'Wanafika mpaka wa Sudan. Vita vimekwisha.' }, on: ['sudan', 'tz-north', 'flag-border'], fx: 'chime' },
    ],
  },
  {
    id: 'cost', name: { en: 'The cost', sw: 'Gharama' }, date: { en: 'After the war', sw: 'Baada ya vita' }, place: { en: 'Tanzania and Uganda', sw: 'Tanzania na Uganda' },
    on: ['names'], view: 'full', mood: 0.2, src: 'Francis 1994, p. 126; Atuhaire 2007; Cooper & Fontanellaz 2015, pp. 39, 51',
    beats: [
      { text: { en: 'Victory came at a price. Tanzania paid for the war alone: an estimated US$500 million to US$1 billion.', sw: 'Ushindi ulikuja kwa gharama. Tanzania ililipia vita peke yake: inakadiriwa dola za Marekani milioni 500 hadi bilioni 1.' }, on: ['hl-tz'] },
      { text: { en: 'Uganda’s troubles were not over. A new war followed, and Yoweri Museveni took power in 1986.', sw: 'Matatizo ya Uganda hayakuisha. Vita vingine vilifuata, na Yoweri Museveni alichukua madaraka mwaka 1986.' }, on: ['hl-ug'] },
    ],
  },
  {
    id: 'question', name: { en: 'Your turn', sw: 'Zamu yako' }, date: { en: 'Think about it', sw: 'Fikiria' }, place: { en: '', sw: '' },
    on: ['names', 'dim'], view: 'full', mood: 0.1, src: 'Aminzade 2013, p. 200; Lamb 1979; Abaho 2009; Thom 1988, p. 55',
    beats: [{ text: question.q, interact: 'question' }],
  },
];

/** Positions for the Lukaya interaction (approximate, for illustration). */
export const lukaya = {
  enemy: [31.874, -0.151] as [number, number], // Lukaya town
  b201: [31.80, -0.27] as [number, number], // pushed back towards Masaka
  b208start: [31.47, 0.22] as [number, number], // about 60 km north-west of Lukaya
  target: [31.93, -0.02] as [number, number], // on the Kampala road, behind the enemy
};
