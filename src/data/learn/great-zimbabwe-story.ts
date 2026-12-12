/**
 * Great Zimbabwe as a short interactive 3D story (/learn/great-zimbabwe).
 * One or two short sentences per screen, in English and Kiswahili. `src` keys match the bibliography in src/data/learn/great-zimbabwe.ts.
 * `cam` is a 3D camera shot: [lon, lat] to look at, distance (km), bearing of the camera from that point (0 = from the south)
 * and tilt above the horizon (degrees). `sky`: day (default), dawn or night.
 * Evidence: dates are archaeologists' ranges; the trade route, river courses and people are illustrative.
 * The Kiswahili is a first draft for a native speaker to check.
 */
type T = { en: string; sw: string };
export type Cam = { at: [number, number]; dist: number; az: number; tilt: number };
export type Beat = { text: T; date?: T; on?: string[]; cam?: Cam; sky?: 'day' | 'dawn' | 'night'; fx?: 'boom' | 'booms' | 'chime' | 'rise' | 'static'; interact?: 'trade' | 'imports' | 'readings' | 'decline' | 'builders' | 'question' };
export type Scene = { id: string; name: T; date: T; place: T; on: string[]; view: 'full'; cam: Cam; sky?: 'day' | 'dawn' | 'night'; mood: number; src: string; note?: T; beats: Beat[] };

export const GE: [number, number] = [30.9343, -20.273];
export const HILL: [number, number] = [30.9347, -20.2673];
export const INTRO: Cam = { at: [32, -16.5], dist: 3600, az: 0, tilt: 55 };
const PLATEAU: Cam = { at: [30.4, -19.2], dist: 1100, az: 10, tilt: 45 };
const SITE: Cam = { at: [30.9345, -20.2702], dist: 1.5, az: 340, tilt: 30 };
const HILLC: Cam = { at: HILL, dist: 0.42, az: 20, tilt: 30 };
const GEC: Cam = { at: GE, dist: 0.3, az: 160, tilt: 34 };
const TRADE: Cam = { at: [33.2, -19.6], dist: 1000, az: 0, tilt: 46 };
const OCEAN: Cam = { at: [35.5, -14.5], dist: 2600, az: 350, tilt: 50 };
const NORTH: Cam = { at: [30.2, -17.6], dist: 1500, az: 0, tilt: 48 };

export const ui = {
  title: { en: 'Great Zimbabwe', sw: 'Zimbabwe Kuu' },
  sub: { en: 'Houses of stone · 1000–1600', sw: 'Nyumba za mawe · 1000–1600' },
  tagline: { en: 'A stone city on a granite hill, gold for the Indian Ocean, and the fight over who built it. A 3D story, about 7 minutes, with sound.', sw: 'Mji wa mawe juu ya kilima cha granite, dhahabu kwa Bahari ya Hindi, na mvutano kuhusu nani aliujenga. Hadithi ya 3D, takriban dakika 7, pamoja na sauti.' },
  quoteNote: { en: 'Quotations are translated from Portuguese by the sources named.', sw: 'Nukuu zimetafsiriwa kutoka Kireno na vyanzo vilivyotajwa.' },
  drag: { en: 'Drag to turn the view. Scroll to zoom.', sw: 'Buruta kugeuza mandhari. Sogeza kukuza.' },
  // gold to the coast
  tradeHint: { en: 'Drag to take the gold and ivory to the coast.', sw: 'Buruta kupeleka dhahabu na pembe za ndovu pwani.' },
  tradeYears: { en: 'Great Zimbabwe|The plateau|Down the Save|The lowlands|Sofala', sw: 'Zimbabwe Kuu|Uwanda wa juu|Kushuka Mto Save|Nyanda za chini|Sofala' },
  tradeDone: { en: 'At Sofala, Swahili merchants took the gold and ivory into the Indian Ocean trade.', sw: 'Huko Sofala, wafanyabiashara Waswahili walichukua dhahabu na pembe za ndovu kuingia katika biashara ya Bahari ya Hindi.' },
  tradeNote: { en: 'The route on the map is illustrative. Traders used the Save and Runde rivers, possibly by canoe.', sw: 'Njia kwenye ramani ni mfano. Wafanyabiashara walitumia mito Save na Runde, huenda kwa mitumbwi.' },
  // what came back
  importsQ: { en: 'What came back up from the coast? Tap each find.', sw: 'Nini kilirudi kutoka pwani? Gusa kila kitu kilichopatikana.' },
  imports: [
    { k: { en: 'From China', sw: 'Kutoka China' }, v: { en: 'Green-glazed stoneware and blue-and-white porcelain of the 1300s and 1400s', sw: 'Vyombo vya udongo vya rangi ya kijani na kauri nyeupe na buluu vya miaka ya 1300 na 1400' } },
    { k: { en: 'From Persia', sw: 'Kutoka Uajemi' }, v: { en: 'Glass beads and bowls', sw: 'Shanga za kioo na bakuli' } },
    { k: { en: 'From Arabia', sw: 'Kutoka Uarabuni' }, v: { en: 'Coins', sw: 'Sarafu' } },
  ],
  importsDone: { en: 'These goods probably came through Swahili ports such as Kilwa. Yet there is no sign that ideas about building travelled the same way: the walls are a local tradition.', sw: 'Bidhaa hizi huenda zilipitia bandari za Waswahili kama Kilwa. Lakini hakuna dalili kwamba mawazo ya ujenzi yalisafiri njia hiyo: kuta ni mapokeo ya wenyeji.' },
  // two readings
  readingsQ: { en: 'Why are there three groups of buildings? Tap each reading.', sw: 'Kwa nini kuna makundi matatu ya majengo? Gusa kila tafsiri.' },
  readings: [
    { k: { en: 'Successive kings', sw: 'Wafalme mfululizo' }, v: { en: 'New rulers built new homes. Power moved from the Hill to the Great Enclosure, then down to the Valley.', sw: 'Watawala wapya walijenga makazi mapya. Mamlaka yalihama kutoka Kilimani hadi Ua Mkuu, kisha chini Bondeni.' } },
    { k: { en: 'Different roles', sw: 'Kazi tofauti' }, v: { en: 'The parts were used at the same time: the Hill for ritual, the Great Enclosure for the king, the Valley for townspeople.', sw: 'Sehemu zote zilitumika wakati mmoja: Kilima kwa matambiko, Ua Mkuu kwa mfalme, Bonde kwa wakazi wa mji.' } },
  ],
  readingsDone: { en: 'Archaeologists still disagree. Dating of the finds is the main evidence, and some of it does not fit the second reading.', sw: 'Wanaakiolojia bado hawakubaliani. Umri wa vitu vilivyopatikana ndio ushahidi mkuu, na baadhi yake haulingani na tafsiri ya pili.' },
  // decline
  declineQ: { en: 'Why was the city abandoned? Nobody knows. Tap each idea.', sw: 'Kwa nini mji uliachwa? Hakuna anayejua. Gusa kila wazo.' },
  decline: [
    { k: { en: 'Worn-out land', sw: 'Ardhi iliyochoka' }, v: { en: 'A growing population needed more farmland. Oral tradition speaks of a shortage of salt.', sw: 'Idadi ya watu iliyokua ilihitaji mashamba zaidi. Mapokeo simulizi yanazungumzia uhaba wa chumvi.' } },
    { k: { en: 'Water', sw: 'Maji' }, v: { en: 'The water under the hill may have run low or become dirty.', sw: 'Maji chini ya kilima huenda yalipungua au kuchafuka.' } },
    { k: { en: 'Trade moved', sw: 'Biashara ilihama' }, v: { en: 'World demand for gold fell in the 1400s, and new routes along the Zambezi passed the city by.', sw: 'Mahitaji ya dhahabu duniani yalishuka katika miaka ya 1400, na njia mpya kando ya Mto Zambezi ziliupita mji.' } },
  ],
  declineDone: { en: 'Probably several causes together. Power shifted north to Mutapa and west to Khami.', sw: 'Huenda sababu kadhaa kwa pamoja. Mamlaka yalihamia kaskazini Mutapa na magharibi Khami.' },
  // who built it?
  buildersQ: { en: 'Who built Great Zimbabwe? Tap each answer people gave.', sw: 'Nani alijenga Zimbabwe Kuu? Gusa kila jibu watu walilotoa.' },
  builders: [
    { k: { en: 'Karl Mauch, 1871', sw: 'Karl Mauch, 1871' }, tag: 'myth', v: { en: 'Ophir, the biblical land of gold of King Solomon and the Queen of Sheba.', sw: 'Ofiri, nchi ya dhahabu ya Mfalme Sulemani na Malkia wa Sheba katika Biblia.' } },
    { k: { en: 'J. T. Bent, 1891', sw: 'J. T. Bent, 1891' }, tag: 'myth', v: { en: 'Foreign builders from the north, such as Phoenicians or Arabs.', sw: 'Wajenzi wa kigeni kutoka kaskazini, kama Wafoinike au Waarabu.' } },
    { k: { en: 'Gertrude Caton-Thompson, 1931', sw: 'Gertrude Caton-Thompson, 1931' }, tag: 'recorded', v: { en: 'Africans: the evidence showed a local, African city.', sw: 'Waafrika: ushahidi ulionyesha mji wa wenyeji, wa Kiafrika.' } },
  ],
  buildersDone: { en: 'The evidence was clear, yet Rhodesia’s white government kept pressing for the foreign-builder story into the 1970s.', sw: 'Ushahidi ulikuwa wazi, lakini serikali ya wazungu ya Rhodesia iliendelea kushinikiza hadithi ya wajenzi wa kigeni hadi miaka ya 1970.' },
};

export const question = {
  q: { en: 'Why does Great Zimbabwe matter today?', sw: 'Kwa nini Zimbabwe Kuu ni muhimu leo?' },
  options: [
    { en: 'It shows an African state that built in stone and traded across the Indian Ocean.', sw: 'Inaonyesha dola ya Kiafrika iliyojenga kwa mawe na kufanya biashara kuvuka Bahari ya Hindi.', src: 'Pikirayi 2020; Mlambo 2014, p. 17' },
    { en: 'The fight over who built it shows how history can be twisted for power.', sw: 'Mvutano kuhusu nani aliijenga unaonyesha jinsi historia inavyoweza kupotoshwa kwa ajili ya mamlaka.', src: 'Garlake 2002, pp. 23–25; Frederikse 1990, pp. 10–11' },
    { en: 'It is still a sacred place for the people who live around it.', sw: 'Bado ni mahali patakatifu kwa watu wanaoishi karibu nayo.', src: 'Fontein 2006' },
  ],
  answer: { en: 'All three. A whole country took its name from these walls, while local families still see them as the home of their ancestors. Whose story should a monument tell?', sw: 'Yote matatu. Nchi nzima ilichukua jina lake kutoka kuta hizi, huku familia za wenyeji bado zikiziona kama makazi ya mababu zao. Mnara wa kumbukumbu unapaswa kusimulia hadithi ya nani?' },
};

export const scenes: Scene[] = [
  {
    id: 'plateau', name: { en: 'The plateau', sw: 'Uwanda wa juu' }, date: { en: 'c. 1000', sw: 'takriban 1000' }, place: { en: 'Between the Zambezi and the Limpopo', sw: 'Kati ya Zambezi na Limpopo' },
    on: ['names'], view: 'full', cam: PLATEAU, mood: 0.15, src: 'Pikirayi 2020; Pwiti 1991; Owomoyela 2002, p. 7',
    note: { en: 'The small stone sites, cattle and herders on the map are placed for illustration.', sw: 'Maeneo madogo ya mawe, ng’ombe na wachungaji kwenye ramani wamewekwa kwa mfano.' },
    beats: [
      { text: { en: 'Between the Zambezi and Limpopo rivers rises a high, cool plateau of granite hills. Farming peoples had lived here for centuries. Around the year 1000, ancestors of today’s Shona settled by a granite hill near today’s Masvingo.', sw: 'Kati ya mito Zambezi na Limpopo kuna uwanda wa juu, wenye baridi, wa vilima vya granite. Watu wakulima walikuwa wameishi hapa kwa karne nyingi. Karibu mwaka 1000, mababu wa Washona wa leo walihamia karibu na kilima cha granite karibu na Masvingo ya leo.' }, on: ['plateau', 'pl-gz'], fx: 'rise' },
      { text: { en: 'They grew grain and kept cattle, which were especially important. Over time their rulers built walls of stone, and a state grew that took tribute from over 150 local chiefs.', sw: 'Walilima nafaka na kufuga ng’ombe, ambao walikuwa muhimu hasa. Kwa muda watawala wao walijenga kuta za mawe, na dola ikakua iliyopokea kodi kutoka kwa machifu zaidi ya 150.' }, on: ['plateau', 'pl-gz', 'cattle', 'zimbabwes'], cam: { at: [30.6, -19.9], dist: 520, az: 15, tilt: 40 } },
    ],
  },
  {
    id: 'hill', name: { en: 'Houses of stone', sw: 'Nyumba za mawe' }, date: { en: '1000s–1200s', sw: 'miaka ya 1000–1200' }, place: { en: 'Great Zimbabwe', sw: 'Zimbabwe Kuu' },
    on: ['site-names', 'hill', 'ge', 'valley'], view: 'full', cam: SITE, mood: 0.2, src: 'Chirikure & Pikirayi 2008; Newitt 2002, p. 39; Lafon 1994; Garlake 1973, p. 13; Chirikure et al. 2017',
    note: { en: 'Population figures are estimates. The houses and people on the map are illustrative.', sw: 'Idadi ya watu ni makadirio. Nyumba na watu kwenye ramani ni mfano.' },
    beats: [
      { text: { en: 'Here grew a city with some of the oldest and largest stone buildings in southern Africa. It covered more than 7 square kilometres and, at its height, held up to 10,000 people.', sw: 'Hapa ulikua mji wenye baadhi ya majengo ya mawe ya zamani na makubwa zaidi kusini mwa Afrika. Ulienea zaidi ya kilomita za mraba 7 na, katika kilele chake, ulikuwa na watu hadi 10,000.' }, on: ['houses'] },
      { text: { en: 'The oldest part is on the granite hill, built among huge boulders from the 1000s. People call these places dzimba dza mabwe: “houses of stone”.', sw: 'Sehemu ya zamani zaidi iko juu ya kilima cha granite, ilijengwa katikati ya majabali makubwa kuanzia miaka ya 1000. Watu huita mahali hapa dzimba dza mabwe: “nyumba za mawe”.' }, on: ['houses', 'hill-l'], cam: HILLC },
      { text: { en: 'In 1531 a Portuguese captain on the coast was told the name: “Symbaoe … which signifies court.”', sw: 'Mwaka 1531 nahodha mmoja wa Kireno pwani aliambiwa jina hilo: “Symbaoe … ambalo maana yake ni baraza la mfalme.”' }, date: { en: '1531', sw: '1531' }, on: ['houses', 'hill-l', 'pegado'] },
    ],
  },
  {
    id: 'trade', name: { en: 'Gold to the coast', sw: 'Dhahabu kwenda pwani' }, date: { en: '1300s–1400s', sw: 'miaka ya 1300–1400' }, place: { en: 'The plateau and the Swahili coast', sw: 'Uwanda wa juu na pwani ya Waswahili' },
    on: ['names', 'pl-gz', 'pl-sofala'], view: 'full', cam: TRADE, mood: 0.25, src: 'Chirikure et al. 2015; Mlambo 2014, p. 17; Hawarden 2018, pp. 65, 77; Delius et al. 2024; Ndoro 2005; Zhao Bing; Garlake 2002, p. 185',
    beats: [
      { text: { en: 'Around 1300 Great Zimbabwe took over from Mapungubwe, to the south, as the great trading centre of the interior.', sw: 'Karibu mwaka 1300 Zimbabwe Kuu ilichukua nafasi ya Mapungubwe, upande wa kusini, kama kitovu kikuu cha biashara cha bara.' }, on: ['pl-mapungubwe', 'shift'], cam: { at: [30.2, -21.2], dist: 700, az: 0, tilt: 44 } },
      { text: { en: 'Its rulers controlled the routes from the plateau’s goldfields to the Swahili port of Sofala.', sw: 'Watawala wake walidhibiti njia kutoka machimbo ya dhahabu ya uwanda wa juu hadi bandari ya Waswahili ya Sofala.' }, on: ['traders'], interact: 'trade' },
      { text: { en: 'From the coast, goods came back from across the Indian Ocean.', sw: 'Kutoka pwani, bidhaa zilirudi kutoka ng’ambo ya Bahari ya Hindi.' }, on: ['pl-kilwa', 'ocean', 'dhow'], cam: OCEAN, interact: 'imports' },
    ],
  },
  {
    id: 'enclosure', name: { en: 'The Great Enclosure', sw: 'Ua Mkuu' }, date: { en: '1200s–1400s', sw: 'miaka ya 1200–1400' }, place: { en: 'Great Zimbabwe', sw: 'Zimbabwe Kuu' },
    on: ['site-names', 'hill', 'ge', 'valley', 'houses'], view: 'full', cam: GEC, mood: 0.2, src: 'Garlake 1973, p. 29; Chirikure & Pikirayi 2008; Beach 1998; Huffman 2014; Collett, Vines & Hughes 1992; Vieri et al. 2023',
    beats: [
      { text: { en: 'In the valley below the hill rose the Great Enclosure. Its outer wall runs about 250 metres and stands up to 11 metres high, built of granite blocks without mortar.', sw: 'Katika bonde chini ya kilima ulisimama Ua Mkuu. Ukuta wake wa nje una urefu wa takriban mita 250 na kimo cha hadi mita 11, umejengwa kwa matofali ya granite bila chokaa.' }, on: ['ge-l', 'wall-l'], fx: 'chime' },
      { text: { en: 'Inside stands the Conical Tower, 9 metres high. Elsewhere in the city, craftspeople melted gold in clay crucibles and made it into wire and beads.', sw: 'Ndani kuna Mnara wa Koni, wenye kimo cha mita 9. Katika sehemu nyingine za mji, mafundi waliyeyusha dhahabu katika vyungu vya udongo na kuitengeneza kuwa nyaya na shanga.' }, on: ['ge-l', 'tower-l'], cam: { at: [30.9346, -20.2727], dist: 0.14, az: 210, tilt: 22 } },
      { text: { en: 'Why build three separate groups of walls: on the hill, in the Great Enclosure and in the valley?', sw: 'Kwa nini kujenga makundi matatu tofauti ya kuta: kilimani, katika Ua Mkuu na bondeni?' }, on: ['ge-l', 'hill-l', 'valley-l'], cam: SITE, interact: 'readings' },
    ],
  },
  {
    id: 'birds', name: { en: 'The soapstone birds', sw: 'Ndege wa jiwe la sabuni' }, date: { en: '1200s–1400s', sw: 'miaka ya 1200–1400' }, place: { en: 'The Hill Complex', sw: 'Majengo ya Kilimani' },
    on: ['site-names', 'hill', 'ge', 'houses'], view: 'full', cam: { at: [30.9351, -20.2672], dist: 0.16, az: 200, tilt: 22 }, mood: 0.3, src: 'Garlake 2002, p. 158; Garlake 1973, pp. 27, 119; Nelson 2019, p. 10',
    note: { en: 'Where each bird stood is unknown; the bird on the map is placed for illustration and drawn larger than life.', sw: 'Mahali kila ndege aliposimama hapajulikani; ndege kwenye ramani amewekwa kwa mfano na amechorwa mkubwa kuliko halisi.' },
    beats: [
      { text: { en: 'Eight birds carved from soapstone once stood on stone pillars as tall as a person, probably in the Eastern Enclosure on the hill.', sw: 'Ndege wanane waliochongwa kwa jiwe la sabuni waliwahi kusimama juu ya nguzo za mawe zenye kimo cha mtu, huenda katika Ua wa Mashariki kilimani.' }, on: ['bird', 'east-l'], fx: 'chime' },
      { text: { en: 'They probably show the bateleur eagle, which in Shona belief carries messages between people and God, Mwari.', sw: 'Huenda wanaonyesha tai bateleur, ambaye katika imani ya Washona hubeba ujumbe kati ya watu na Mungu, Mwari.' }, on: ['bird', 'east-l'] },
    ],
  },
  {
    id: 'decline', name: { en: 'The city empties', sw: 'Mji unahamwa' }, date: { en: '1400s–1600s', sw: 'miaka ya 1400–1600' }, place: { en: 'Southern Africa', sw: 'Kusini mwa Afrika' },
    on: ['names', 'pl-gz'], view: 'full', cam: NORTH, mood: 0.4, src: 'Pikirayi 2020; Pikirayi 2006, p. 10; Newitt 2018; van Waarden 2012, p. 50',
    beats: [
      { text: { en: 'From the 1400s the city lost its power, and by the 1600s it was abandoned.', sw: 'Kuanzia miaka ya 1400 mji ulipoteza nguvu zake, na kufikia miaka ya 1600 ulikuwa umeachwa.' }, on: ['pl-mutapa', 'pl-khami'], interact: 'decline' },
      { text: { en: 'In Korekore oral tradition, a royal named Mutota led people north in search of salt and founded the Mutapa state.', sw: 'Katika mapokeo simulizi ya Wakorekore, mtu wa ukoo wa kifalme aitwaye Mutota aliwaongoza watu kaskazini kutafuta chumvi na akaanzisha dola ya Mutapa.' }, on: ['pl-mutapa', 'pl-khami', 'mutota'] },
    ],
  },
  {
    id: 'controversy', name: { en: 'Who built it?', sw: 'Nani aliijenga?' }, date: { en: '1871–1970s', sw: '1871–miaka ya 1970' }, place: { en: 'Great Zimbabwe', sw: 'Zimbabwe Kuu' },
    on: ['site-names', 'hill', 'ge', 'valley'], view: 'full', cam: SITE, sky: 'dawn', mood: 0.45, src: 'Karl Mauch (Wikipedia); Zimbabwe Bird (Wikipedia); Bent 1895; Kaarsholm 1992; Caton-Thompson 1931; Garlake 2002, pp. 23–24; Frederikse 1990, pp. 10–11; De Baets 2002, pp. 621–625',
    beats: [
      { text: { en: 'European visitors arrived in the late 1800s. In 1889 a hunter, Willi Posselt, hacked a bird off its pillar and sold it to Cecil Rhodes.', sw: 'Wageni wa Ulaya walifika mwishoni mwa miaka ya 1800. Mwaka 1889 mwindaji, Willi Posselt, alimkata ndege kutoka kwenye nguzo yake na kumuuza kwa Cecil Rhodes.' }, date: { en: '1889', sw: '1889' } },
      { text: { en: 'From the 1890s to the 1920s, treasure hunters dug through the site for gold, destroying layers that archaeologists could have read.', sw: 'Kuanzia miaka ya 1890 hadi 1920, wawindaji hazina walichimba eneo hilo kutafuta dhahabu, wakaharibu matabaka ambayo wanaakiolojia wangeweza kuyasoma.' }, date: { en: '1890s–1920s', sw: 'miaka ya 1890–1920' } },
      { text: { en: 'Many settlers refused to believe that Africans had built it.', sw: 'Walowezi wengi walikataa kuamini kwamba Waafrika ndio waliojenga.' }, interact: 'builders' },
      { text: { en: 'In the 1960s and 70s, archaeologists who said Africans built it were censored. Some, like Peter Garlake, left the country.', sw: 'Katika miaka ya 1960 na 70, wanaakiolojia waliosema Waafrika ndio waliojenga walidhibitiwa. Baadhi yao, kama Peter Garlake, waliondoka nchini.' }, date: { en: '1960s–1970s', sw: 'miaka ya 1960–1970' } },
    ],
  },
  {
    id: 'nation', name: { en: 'A nation’s name', sw: 'Jina la taifa' }, date: { en: '1980', sw: '1980' }, place: { en: 'Zimbabwe', sw: 'Zimbabwe' },
    on: ['site-names', 'hill', 'ge', 'valley', 'houses'], view: 'full', cam: { at: [30.9345, -20.2702], dist: 2.6, az: 20, tilt: 38 }, mood: 0.2, src: 'Garlake 2002, pp. 23–25; Zimbabwe Bird (Wikipedia); UNESCO 1986; Fontein 2006',
    beats: [
      { text: { en: 'At independence in 1980, the new country took its name from the ruins: Zimbabwe. The soapstone bird is on its flag.', sw: 'Wakati wa uhuru mwaka 1980, nchi mpya ilichukua jina lake kutoka magofu haya: Zimbabwe. Ndege wa jiwe la sabuni yuko kwenye bendera yake.' }, date: { en: '1980', sw: '1980' }, on: ['bird-flag'], fx: 'chime' },
      { text: { en: 'In 1981 South Africa returned four of the birds; one is still in Rhodes’s old house in Cape Town. In 1986 Great Zimbabwe became a UNESCO World Heritage Site.', sw: 'Mwaka 1981 Afrika Kusini ilirudisha ndege wanne; mmoja bado yuko katika nyumba ya zamani ya Rhodes huko Cape Town. Mwaka 1986 Zimbabwe Kuu ikawa Urithi wa Dunia wa UNESCO.' }, date: { en: '1981–1986', sw: '1981–1986' }, on: ['bird-flag'] },
      { text: { en: 'For many families nearby it is not a ruin at all, but a living, sacred place of the ancestors and Mwari.', sw: 'Kwa familia nyingi za karibu hapa si gofu hata kidogo, bali ni mahali hai, patakatifu pa mababu na Mwari.' }, sky: 'dawn' },
    ],
  },
  {
    id: 'question', name: { en: 'Your turn', sw: 'Zamu yako' }, date: { en: 'Think about it', sw: 'Fikiria' }, place: { en: '', sw: '' },
    on: ['names', 'pl-gz', 'pl-sofala', 'pl-kilwa'], view: 'full', cam: INTRO, mood: 0.1, src: 'Pikirayi 2020; Garlake 2002, pp. 23–25; Fontein 2006',
    beats: [{ text: question.q, interact: 'question' }],
  },
];
