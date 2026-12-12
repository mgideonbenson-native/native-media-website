/**
 * Mansa Musa and the Mali Empire as a short interactive 3D story (/learn/mansa-musa).
 * One or two short sentences per screen, in English and Kiswahili. `src` keys match the bibliography in src/data/learn/musa.ts.
 * `cam` is a 3D camera shot: [lon, lat] to look at, distance (km), bearing of the camera from that point (0 = from the south)
 * and tilt above the horizon (degrees). `sky`: day (default), dawn or night.
 * Evidence: figures from the medieval Arabic chroniclers are given as their claims, not as counts; the hajj route is illustrative.
 * The Kiswahili is a first draft for a native speaker to check.
 */
type T = { en: string; sw: string };
export type Cam = { at: [number, number]; dist: number; az: number; tilt: number };
export type Beat = { text: T; date?: T; on?: string[]; cam?: Cam; sky?: 'day' | 'dawn' | 'night'; fx?: 'boom' | 'booms' | 'chime' | 'rise' | 'static'; interact?: 'trade' | 'claims' | 'journey' | 'goldprice' | 'question' };
export type Scene = { id: string; name: T; date: T; place: T; on: string[]; view: 'full'; cam: Cam; sky?: 'day' | 'dawn' | 'night'; mood: number; src: string; note?: T; beats: Beat[] };

export const INTRO: Cam = { at: [12, 18], dist: 5200, az: 0, tilt: 55 };
const WEST: Cam = { at: [-6.5, 15.5], dist: 2100, az: 5, tilt: 50 };
const TRADE: Cam = { at: [-6, 17.5], dist: 2300, az: 350, tilt: 48 };
const ROUTE: Cam = { at: [11.5, 21], dist: 5000, az: 0, tilt: 58 };
const NIANI: Cam = { at: [-8.38, 11.38], dist: 120, az: 20, tilt: 30 };
const CAIRO: Cam = { at: [31.15, 30.0], dist: 70, az: 40, tilt: 26 };
const EGYPT: Cam = { at: [33.5, 25.5], dist: 2300, az: 330, tilt: 48 };
const TIMBUKTU: Cam = { at: [-3.005, 16.772], dist: 16, az: 200, tilt: 30 };

export const ui = {
  title: { en: 'Mansa Musa', sw: 'Mansa Musa' },
  sub: { en: 'The Mali Empire · 1324', sw: 'Dola ya Mali · 1324' },
  tagline: { en: 'Gold, salt, a pilgrimage across the Sahara, and a city of scholars. A 3D story, about 7 minutes, with sound.', sw: 'Dhahabu, chumvi, hija kuvuka Sahara, na mji wa wasomi. Hadithi ya 3D, takriban dakika 7, pamoja na sauti.' },
  quoteNote: { en: 'Quotations are translated from medieval Arabic, Catalan and other languages by the sources named.', sw: 'Nukuu zimetafsiriwa kutoka Kiarabu cha zama za kati, Kikatalani na lugha nyingine na vyanzo vilivyotajwa.' },
  drag: { en: 'Drag to turn the view. Scroll to zoom.', sw: 'Buruta kugeuza mandhari. Sogeza kukuza.' },
  // salt for gold
  tradeHint: { en: 'Drag to move the caravans.', sw: 'Buruta kusogeza misafara.' },
  tradeYears: { en: 'Leaving|On the road|Arriving|Trading', sw: 'Wanaondoka|Njiani|Wanafika|Biashara' },
  tradeDone: { en: 'Salt came south, gold went north. Mali grew rich by taxing the trade.', sw: 'Chumvi ilikuja kusini, dhahabu ilienda kaskazini. Mali ilitajirika kwa kutoza ushuru biashara hiyo.' },
  // the chroniclers' numbers
  claimsQ: { en: 'What did later Arabic writers say about the caravan? Tap each claim.', sw: 'Waandishi wa Kiarabu wa baadaye walisema nini kuhusu msafara? Gusa kila dai.' },
  claims: [
    { k: { en: 'Camels carrying gold', sw: 'Ngamia waliobeba dhahabu' }, v: { en: '“80 camels”, each with 50–300 lb of gold dust', sw: '“Ngamia 80”, kila mmoja na ratili 50–300 za vumbi la dhahabu' } },
    { k: { en: 'People in the procession', sw: 'Watu katika msafara' }, v: { en: '“Thousands”, among them many enslaved people', sw: '“Maelfu”, miongoni mwao watumwa wengi' } },
    { k: { en: 'Generosity on the road', sw: 'Ukarimu njiani' }, v: { en: 'Gold given to the poor, and “a mosque every Friday”', sw: 'Dhahabu kwa maskini, na “msikiti kila Ijumaa”' } },
  ],
  claimsDone: { en: 'The figures vary widely between writers. Historians treat them as a way of saying “more gold than we could imagine”, not as counts.', sw: 'Takwimu zinatofautiana sana kati ya waandishi. Wanahistoria wanazichukulia kama njia ya kusema “dhahabu nyingi kuliko tunavyoweza kufikiria”, si hesabu halisi.' },
  // the journey
  journeyHint: { en: 'Drag to cross the Sahara.', sw: 'Buruta kuvuka Sahara.' },
  journeyYears: { en: 'Mali|Walata|The Sahara|Oases|Egypt|Cairo, July 1324', sw: 'Mali|Walata|Sahara|Oasisi|Misri|Kairo, Julai 1324' },
  journeyDone: { en: 'The whole pilgrimage is reckoned at about 2,700 miles (4,300 km).', sw: 'Hija nzima inakadiriwa kuwa takriban maili 2,700 (km 4,300).' },
  journeyNote: { en: 'The route on the map is illustrative: the sources do not record it exactly.', sw: 'Njia kwenye ramani ni mfano: vyanzo havionyeshi njia kamili.' },
  // the gold price in Cairo
  goldQ: { en: 'Did Musa’s gold make gold cheaper in Cairo? Tap each view.', sw: 'Je, dhahabu ya Musa iliifanya dhahabu kuwa rahisi Kairo? Gusa kila mtazamo.' },
  gold: [
    { k: { en: 'Al-Umari, writing c. 1337', sw: 'Al-Umari, akiandika takriban 1337' }, v: { en: 'A mithqal of gold fell from 25 silver dirhams to under 22, and stayed down for twelve years.', sw: 'Mithqali moja ya dhahabu ilishuka kutoka dirhamu 25 za fedha hadi chini ya 22, na ikabaki chini kwa miaka kumi na miwili.' } },
    { k: { en: 'Warren Schultz, historian, 2006', sw: 'Warren Schultz, mwanahistoria, 2006' }, v: { en: 'A fall like that was within the normal ups and downs of gold prices in Mamluk Egypt.', sw: 'Kushuka kama huko kulikuwa ndani ya mabadiliko ya kawaida ya bei ya dhahabu katika Misri ya Mamluki.' } },
  ],
  goldDone: { en: 'The same story, two readings. Popular claims that Musa “crashed Egypt’s economy” go further than the evidence.', sw: 'Hadithi moja, tafsiri mbili. Madai maarufu kwamba Musa “aliporomosha uchumi wa Misri” yanaenda mbali kuliko ushahidi.' },
};

export const question = {
  q: { en: 'Why is Mansa Musa remembered today?', sw: 'Kwa nini Mansa Musa anakumbukwa leo?' },
  options: [
    { en: 'His gold and generosity on the pilgrimage of 1324.', sw: 'Dhahabu na ukarimu wake katika hija ya 1324.', src: 'Levtzion & Hopkins 2000, p. 271; Gomez 2018, p. 114' },
    { en: 'The scholars and buildings that made Timbuktu a centre of learning.', sw: 'Wasomi na majengo yaliyoifanya Timbuktu kuwa kitovu cha elimu.', src: 'Hunwick 1990, pp. 60–61; UNESCO 1988' },
    { en: 'European maps and modern headlines that turned him into a legend.', sw: 'Ramani za Ulaya na vichwa vya habari vya kisasa vilivyomgeuza kuwa hadithi ya kusisimua.', src: 'Collet 2019, p. 106; Cresques Project' },
  ],
  answer: { en: 'All three, and historians add a warning: we know Musa mostly through what others wrote about him. In Mande oral tradition he is a smaller figure than the founders of Mali. What do you make of that?', sw: 'Yote matatu, na wanahistoria wanaongeza onyo: tunamjua Musa zaidi kupitia waliyoandika wengine kumhusu. Katika mapokeo simulizi ya Wamande yeye ni mtu mdogo kuliko waanzilishi wa Mali. Wewe unaonaje?' },
};

export const scenes: Scene[] = [
  {
    id: 'empire', name: { en: 'The Mali Empire', sw: 'Dola ya Mali' }, date: { en: 'c. 1312', sw: 'takriban 1312' }, place: { en: 'West Africa', sw: 'Afrika Magharibi' },
    on: ['names'], view: 'full', cam: WEST, mood: 0.15, src: 'Levtzion 1963, p. 353; Orum 2019, p. 1404; Levtzion & Hopkins 2000; Gomez 2018',
    beats: [
      { text: { en: 'Seven hundred years ago, the Mali Empire stretched across West Africa: land that is now part of Mali, Senegal, the Gambia, Guinea and Mauritania.', sw: 'Miaka mia saba iliyopita, Dola ya Mali ilienea Afrika Magharibi: ardhi ambayo sasa ni sehemu ya Mali, Senegal, Gambia, Guinea na Mauritania.' }, on: ['mali'], fx: 'rise' },
      { text: { en: 'Around 1312 Musa became its ninth ruler, or mansa. He later said the mansa before him had sailed into the Atlantic and never returned. Some historians doubt the story.', sw: 'Karibu mwaka 1312 Musa akawa mtawala wake wa tisa, au mansa. Baadaye alisema mansa aliyemtangulia alisafiri baharini Atlantiki na hakurudi tena. Baadhi ya wanahistoria wanaitilia shaka hadithi hiyo.' }, on: ['mali', 'pl-niani', 'mansa', 'atlantic'], cam: { at: [-10.5, 12.5], dist: 900, az: 20, tilt: 42 } },
    ],
  },
  {
    id: 'trade', name: { en: 'Salt for gold', sw: 'Chumvi kwa dhahabu' }, date: { en: '1300s', sw: 'Miaka ya 1300' }, place: { en: 'The Sahara and the Sahel', sw: 'Sahara na Sahel' },
    on: ['names', 'mali', 'pl-taghaza', 'pl-timbuktu', 'pl-bambuk'], view: 'full', cam: TRADE, mood: 0.2, src: 'National Geographic 2022; Cartwright 2019; Levtzion & Hopkins 2000, p. 282',
    beats: [
      { text: { en: 'Gold was panned and mined in the south, in Bambuk and Bure. Salt was dug in the desert to the north, at places like Taghaza.', sw: 'Dhahabu ilichimbwa kusini, huko Bambuk na Bure. Chumvi ilichimbwa jangwani upande wa kaskazini, mahali kama Taghaza.' }, on: ['goldfields', 'saltmine'] },
      { text: { en: 'Caravans carried one to meet the other.', sw: 'Misafara ilibeba kimoja kukutana na kingine.' }, on: ['goldfields', 'saltmine', 'trade'], interact: 'trade' },
      { text: { en: 'West Africa is estimated to have supplied about two thirds of the gold circulating in the medieval Mediterranean.', sw: 'Inakadiriwa kwamba Afrika Magharibi ilitoa takriban theluthi mbili ya dhahabu iliyokuwa ikizunguka katika eneo la Mediterania zama za kati.' }, on: ['gold-north'], cam: ROUTE },
    ],
  },
  {
    id: 'hajj', name: { en: 'The pilgrimage', sw: 'Hija' }, date: { en: '1324', sw: '1324' }, place: { en: 'Mali', sw: 'Mali' },
    on: ['names', 'mali', 'pl-niani'], view: 'full', cam: NIANI, mood: 0.3, src: 'Levtzion & Hopkins 2000, p. 268; Gomez 2018, pp. 4, 105, 107; Bell 1972; Schultz 2006; Collet 2019',
    note: { en: 'The location of Mali’s capital in Musa’s time is debated. Caravan figures are the chroniclers’ claims, not counts.', sw: 'Mahali pa mji mkuu wa Mali wakati wa Musa panabishaniwa. Takwimu za msafara ni madai ya waandishi, si hesabu.' },
    beats: [
      { text: { en: 'In 1324 Musa set out on the hajj, the pilgrimage to Mecca. He left his son Muhammad to rule while he was away.', sw: 'Mwaka 1324 Musa alianza safari ya hija kwenda Makka. Alimwachia mwanawe Muhammad kutawala akiwa safarini.' }, on: ['caravan-home'] },
      { text: { en: 'He took years of gathered gold, and a huge following that included many enslaved people.', sw: 'Alichukua dhahabu iliyokusanywa kwa miaka mingi, na msafara mkubwa uliojumuisha watumwa wengi.' }, on: ['caravan-home'], interact: 'claims' },
    ],
  },
  {
    id: 'journey', name: { en: 'Across the Sahara', sw: 'Kuvuka Sahara' }, date: { en: '1324', sw: '1324' }, place: { en: 'The Sahara', sw: 'Sahara' },
    on: ['names', 'mali', 'pl-niani', 'pl-walata', 'pl-cairo'], view: 'full', cam: ROUTE, mood: 0.35, src: 'Gomez 2018, p. 4; Levtzion & Hopkins 2000, p. 355',
    note: { en: 'The route on the map is illustrative.', sw: 'Njia kwenye ramani ni mfano.' },
    beats: [
      { text: { en: 'The caravan headed north into the desert, from oasis to oasis.', sw: 'Msafara ulielekea kaskazini jangwani, kutoka oasisi moja hadi nyingine.' }, on: ['route-hajj', 'journey'], interact: 'journey' },
    ],
  },
  {
    id: 'cairo', name: { en: 'Cairo', sw: 'Kairo' }, date: { en: 'July–October 1324', sw: 'Julai–Oktoba 1324' }, place: { en: 'Cairo, Egypt', sw: 'Kairo, Misri' },
    on: ['names', 'pl-cairo'], view: 'full', cam: CAIRO, mood: 0.25, src: 'Levtzion & Hopkins 2000, pp. 271, 355; Gomez 2018, pp. 114–117; Collet 2019, p. 111; Schultz 2006',
    beats: [
      { text: { en: 'In July 1324 the caravan camped for three days beside the pyramids of Giza, then crossed the Nile into Cairo on 19 July.', sw: 'Mwezi Julai 1324 msafara ulipiga kambi kwa siku tatu kando ya piramidi za Giza, kisha ukavuka Mto Nile kuingia Kairo tarehe 19 Julai.' }, date: { en: '19 July 1324', sw: '19 Julai 1324' }, on: ['pyramids', 'camp-giza'], sky: 'dawn' },
      { text: { en: 'The Mamluk sultan, al-Nasir Muhammad, expected Musa to bow down before him. Musa refused at first; when he did bow, he said it was for God alone.', sw: 'Sultani wa Mamluki, al-Nasir Muhammad, alitarajia Musa amsujudie. Musa alikataa mwanzoni; alipoinama, alisema alifanya hivyo kwa ajili ya Mungu peke yake.' }, on: ['pyramids', 'camp-giza', 'citadel'] },
      { text: { en: 'For three months Musa and his people gave and spent gold freely.', sw: 'Kwa miezi mitatu Musa na watu wake walitoa na kutumia dhahabu bila kizuizi.' }, on: ['pyramids', 'camp-giza', 'citadel', 'gold-cairo'], interact: 'goldprice' },
    ],
  },
  {
    id: 'mecca', name: { en: 'Mecca and the road home', sw: 'Makka na safari ya kurudi' }, date: { en: '1324–1325', sw: '1324–1325' }, place: { en: 'Arabia and Egypt', sw: 'Uarabuni na Misri' },
    on: ['names', 'pl-cairo', 'pl-mecca', 'pl-medina'], view: 'full', cam: EGYPT, mood: 0.45, src: 'Collet 2019, pp. 111, 115–122; Gomez 2018, pp. 118–120',
    beats: [
      { text: { en: 'In October Musa joined the official pilgrim caravan to Mecca. There, when a fight broke out between Malian and Turkic pilgrims, he persuaded his men to put away their swords.', sw: 'Mwezi Oktoba Musa alijiunga na msafara rasmi wa mahujaji kwenda Makka. Huko, ugomvi ulipozuka kati ya mahujaji wa Mali na wa Kituruki, aliwashawishi watu wake waweke chini panga zao.' }, date: { en: 'October 1324', sw: 'Oktoba 1324' }, on: ['route-mecca'] },
      { text: { en: 'The road home was a disaster. Many of his people died of cold, hunger and raids. Musa had to borrow money from Cairo’s merchants.', sw: 'Safari ya kurudi ilikuwa msiba. Watu wake wengi walikufa kwa baridi, njaa na mashambulizi. Musa alilazimika kukopa fedha kutoka kwa wafanyabiashara wa Kairo.' }, date: { en: '1325', sw: '1325' }, on: ['route-mecca', 'hardship'] },
    ],
  },
  {
    id: 'timbuktu', name: { en: 'A city of scholars', sw: 'Mji wa wasomi' }, date: { en: '1325–1330s', sw: '1325–miaka ya 1330' }, place: { en: 'Timbuktu', sw: 'Timbuktu' },
    on: ['names', 'pl-timbuktu'], view: 'full', cam: TIMBUKTU, mood: 0.15, src: 'Hunwick 1990, pp. 59–66; UNESCO 1988; Prussin 1986; Aradeon 1989; De Villiers & Hirtle 2007, p. 74',
    beats: [
      { text: { en: 'Musa brought scholars home with him, including the Andalusian poet Abu Ishaq al-Sahili and experts in Islamic law.', sw: 'Musa alirudi na wasomi, akiwemo mshairi wa Andalusia Abu Ishaq al-Sahili na wataalamu wa sheria ya Kiislamu.' }, on: ['scholars'] },
      { text: { en: 'In Timbuktu the great Djinguereber Mosque was completed in 1327. Built of earth, straw and wood, it still stands, a UNESCO World Heritage Site.', sw: 'Huko Timbuktu Msikiti mkuu wa Djinguereber ulikamilika mwaka 1327. Umejengwa kwa udongo, majani na mbao, bado umesimama, ni Urithi wa Dunia wa UNESCO.' }, date: { en: '1327', sw: '1327' }, on: ['mosque', 'scholars', 'palms'], fx: 'chime' },
      { text: { en: 'Al-Sahili was long called its architect. Historians now see its design as a West African tradition much older than Musa’s reign.', sw: 'Kwa muda mrefu al-Sahili aliitwa mbunifu wake. Wanahistoria sasa wanaona muundo wake kama mapokeo ya Afrika Magharibi ya zamani zaidi kuliko utawala wa Musa.' }, on: ['mosque', 'palms', 'market'] },
    ],
  },
  {
    id: 'map', name: { en: 'On Europe’s maps', sw: 'Kwenye ramani za Ulaya' }, date: { en: '1375', sw: '1375' }, place: { en: 'Majorca', sw: 'Majorca' },
    on: ['names', 'mali'], view: 'full', cam: { at: [-8.33, 11.375], dist: 40, az: 345, tilt: 22 }, mood: 0.15, src: 'Cresques Project; Collet 2022',
    beats: [
      { text: { en: 'In 1375 the Catalan Atlas showed Musa enthroned, holding gold: “the richest and noblest of all these lands, due to the abundance of gold”.', sw: 'Mwaka 1375 Atlasi ya Kikatalani ilimwonyesha Musa kitini, akishika dhahabu: “tajiri na mtukufu kuliko wote katika nchi hizi, kwa sababu ya wingi wa dhahabu”.' }, on: ['atlas-mansa'], fx: 'chime' },
    ],
  },
  {
    id: 'myth', name: { en: 'The richest man ever?', sw: 'Tajiri kuliko wote?' }, date: { en: 'Today', sw: 'Leo' }, place: { en: 'Mali', sw: 'Mali' },
    on: ['names', 'mali'], view: 'full', cam: WEST, mood: 0.2, src: 'Collet 2019, p. 106; Gomez 2018, pp. 92–93, 121; Niane 1984; Levtzion 1963, p. 350',
    beats: [
      { text: { en: 'Websites often call Musa the richest person who ever lived. Historians say his wealth is impossible to calculate. Musa himself spread the story that gold grew like a plant in his land.', sw: 'Tovuti mara nyingi zinamwita Musa mtu tajiri kuliko wote waliowahi kuishi. Wanahistoria wanasema utajiri wake hauwezi kuhesabiwa. Musa mwenyewe alieneza hadithi kwamba dhahabu iliota kama mmea katika nchi yake.' }, on: ['atlas-mansa'] },
      { text: { en: 'He died around 1337. In Mande oral tradition, some griots even criticise him for spending Mali’s wealth.', sw: 'Alikufa karibu mwaka 1337. Katika mapokeo simulizi ya Wamande, baadhi ya wasimulizi (griots) hata wanamkosoa kwa kutumia utajiri wa Mali.' }, date: { en: 'c. 1337', sw: 'takriban 1337' } },
    ],
  },
  {
    id: 'question', name: { en: 'Your turn', sw: 'Zamu yako' }, date: { en: 'Think about it', sw: 'Fikiria' }, place: { en: '', sw: '' },
    on: ['names', 'mali', 'pl-timbuktu', 'pl-cairo', 'pl-mecca'], view: 'full', cam: INTRO, mood: 0.1, src: 'Collet 2019, p. 106; Gomez 2018, pp. 92–93',
    beats: [{ text: question.q, interact: 'question' }],
  },
];
