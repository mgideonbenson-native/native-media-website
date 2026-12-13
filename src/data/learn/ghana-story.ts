/**
 * Ghana's road to independence as a short interactive 3D story (/learn/ghana-independence).
 * One or two short sentences per screen, in English and Kiswahili. `src` keys match the bibliography in src/data/learn/ghana.ts.
 * `cam` is a 3D camera shot: [lon, lat] to look at, distance (km), bearing of the camera from that point (0 = from the south)
 * and tilt above the horizon (degrees). `sky`: day (default), dawn or night.
 * Evidence: dates and figures follow the books cited; the march route, crowds and other people are illustrative.
 * The Kiswahili is a first draft for a native speaker to check.
 */
type T = { en: string; sw: string };
export type Cam = { at: [number, number]; dist: number; az: number; tilt: number };
export type Beat = { text: T; date?: T; on?: string[]; cam?: Cam; sky?: 'day' | 'dawn' | 'night'; fx?: 'boom' | 'booms' | 'chime' | 'rise' | 'static'; interact?: 'grievances' | 'votes' | 'federal' | 'flag' | 'question' };
export type Scene = { id: string; name: T; date: T; place: T; on: string[]; view: 'full'; cam: Cam; sky?: 'day' | 'dawn' | 'night'; mood: number; src: string; note?: T; beats: Beat[] };

// places in Accra, placed from satellite images
export const CASTLE: [number, number] = [-0.1825, 5.5462]; // Christiansborg (Osu) Castle, seat of the colonial government
export const FORT: [number, number] = [-0.2085, 5.5355]; // James Fort, Jamestown
export const POLO: [number, number] = [-0.203, 5.5445]; // the Old Polo Ground (today the Kwame Nkrumah Memorial Park)
export const CROSS: [number, number] = [-0.1835, 5.5585]; // Christiansborg crossroads: approximate

export const INTRO: Cam = { at: [2, 8], dist: 5200, az: 0, tilt: 55 };
const COLONY: Cam = { at: [-1.2, 7.4], dist: 900, az: 0, tilt: 46 };
const COAST: Cam = { at: [-0.9, 5.9], dist: 420, az: 0, tilt: 42 };
const ACCRA: Cam = { at: [-0.195, 5.546], dist: 6.5, az: 350, tilt: 38 };
const MARCH: Cam = { at: [-0.1845, 5.5545], dist: 1.9, az: 345, tilt: 38 };
const POLOC: Cam = { at: POLO, dist: 1.4, az: 20, tilt: 32 };
const FORTC: Cam = { at: FORT, dist: 1.1, az: 340, tilt: 30 };
const NATION: Cam = { at: [-1.1, 7.9], dist: 1100, az: 0, tilt: 48 };
const AFRICA: Cam = { at: [10, 6], dist: 6200, az: 0, tilt: 58 };

export const ui = {
  title: { en: 'Ghana: the road to independence', sw: 'Ghana: njia ya uhuru' },
  sub: { en: 'The Gold Coast becomes Ghana · 1946–1957', sw: 'Gold Coast inakuwa Ghana · 1946–1957' },
  tagline: { en: 'Veterans shot on the road to the castle, a new party for the masses, a leader who went from prison to government, and a midnight that changed Africa. A 3D story, about 8 minutes, with sound.', sw: 'Wanajeshi wastaafu waliopigwa risasi njiani kuelekea ngome, chama kipya cha umma, kiongozi aliyetoka gerezani hadi serikalini, na usiku wa manane uliobadilisha Afrika. Hadithi ya 3D, takriban dakika 8, pamoja na sauti.' },
  quoteNote: { en: 'Quotations are from the books named in each source.', sw: 'Nukuu zinatoka katika vitabu vilivyotajwa kwenye kila chanzo.' },
  drag: { en: 'Drag to turn the view. Scroll to zoom.', sw: 'Buruta kugeuza mandhari. Sogeza kukuza.' },
  // 1948: why people were angry
  grievancesQ: { en: 'Why was the “model colony” so angry in 1948? Tap each group.', sw: 'Kwa nini “koloni la mfano” lilikuwa na hasira hivyo mwaka 1948? Gusa kila kundi.' },
  grievances: [
    { k: { en: 'Ex-servicemen', sw: 'Wanajeshi wastaafu' }, v: { en: 'About 63,000 men had come home from the Second World War, many from Ethiopia and Burma. Many could not find work, and their benefits were unpaid.', sw: 'Takriban wanaume 63,000 walirudi nyumbani kutoka Vita vya Pili vya Dunia, wengi kutoka Ethiopia na Burma. Wengi hawakupata kazi, na mafao yao hayakulipwa.' } },
    { k: { en: 'Townspeople', sw: 'Wakazi wa mijini' }, v: { en: 'Prices had soared after the war. From January 1948 people boycotted foreign-owned shops.', sw: 'Bei zilipanda sana baada ya vita. Kuanzia Januari 1948 watu walisusia maduka ya wageni.' } },
    { k: { en: 'Cocoa farmers', sw: 'Wakulima wa kakao' }, v: { en: 'To stop a disease called swollen shoot, officials cut down sick cocoa trees, even ones still bearing a crop.', sw: 'Ili kuzuia ugonjwa uitwao swollen shoot, maafisa walikata miti ya kakao iliyougua, hata ile iliyokuwa bado inazaa.' } },
  ],
  grievancesDone: { en: 'Three different groups, three different grievances, and one colonial government to blame. Nkrumah’s task was to bring them together.', sw: 'Makundi matatu tofauti, malalamiko matatu tofauti, na serikali moja ya kikoloni ya kulaumiwa. Kazi ya Nkrumah ilikuwa kuwaunganisha.' },
  // elections
  votesQ: { en: 'Three elections, five years. Tap each one.', sw: 'Chaguzi tatu, miaka mitano. Gusa kila mmoja.' },
  votes: [
    { k: { en: 'February 1951', sw: 'Februari 1951' }, v: { en: 'The CPP wins 34 of the 38 seats fought on party lines. Nkrumah wins in Accra, from his cell.', sw: 'CPP inashinda viti 34 kati ya 38 vilivyoshindaniwa kwa vyama. Nkrumah anashinda Accra, akiwa gerezani.' } },
    { k: { en: 'June 1954', sw: 'Juni 1954' }, v: { en: 'The first assembly elected in full: the CPP wins 71 of 104 seats, and Africans form the whole cabinet.', sw: 'Bunge la kwanza lililochaguliwa lote: CPP inashinda viti 71 kati ya 104, na Waafrika wanaunda baraza lote la mawaziri.' } },
    { k: { en: 'July 1956', sw: 'Julai 1956' }, v: { en: 'Britain asks for one more test. The CPP wins 57% of the vote and a two-thirds majority.', sw: 'Uingereza inaomba jaribio moja zaidi. CPP inapata asilimia 57 ya kura na wingi wa theluthi mbili.' } },
  ],
  votesDone: { en: 'On 3 August 1956 the assembly voted for independence, under the name Nkrumah had proposed: Ghana.', sw: 'Tarehe 3 Agosti 1956 bunge lilipiga kura ya uhuru, kwa jina alilopendekeza Nkrumah: Ghana.' },
  // one state or a federation?
  federalQ: { en: 'What kind of country should Ghana be? Tap each side.', sw: 'Ghana iwe nchi ya aina gani? Gusa kila upande.' },
  federal: [
    { k: { en: 'The CPP: one state', sw: 'CPP: nchi moja' }, v: { en: 'One government in Accra, elected by everyone, to build the nation fast.', sw: 'Serikali moja Accra, iliyochaguliwa na wote, kujenga taifa haraka.' } },
    { k: { en: 'The NLM: a federation', sw: 'NLM: shirikisho' }, v: { en: 'Power for the regions and a house for chiefs, so a CPP majority could not overrule Ashanti and the north.', sw: 'Mamlaka kwa mikoa na baraza la machifu, ili wingi wa CPP usiweze kuzibana Ashanti na kaskazini.' } },
  ],
  federalDone: { en: 'Nkrumah kept one state, but Ghana was split into five regions with some powers of their own, and chiefs had a role in them.', sw: 'Nkrumah alibaki na nchi moja, lakini Ghana iligawanywa katika mikoa mitano yenye mamlaka fulani, na machifu walipewa nafasi ndani yake.' },
  // the flag
  flagQ: { en: 'A new flag went up at midnight. What does it mean? Tap each part.', sw: 'Bendera mpya ilipandishwa usiku wa manane. Ina maana gani? Gusa kila sehemu.' },
  flag: [
    { k: { en: 'Red', sw: 'Nyekundu' }, v: { en: 'The blood shed in the struggle.', sw: 'Damu iliyomwagika katika mapambano.' } },
    { k: { en: 'Gold', sw: 'Dhahabu' }, v: { en: 'The country’s mineral wealth.', sw: 'Utajiri wa madini wa nchi.' } },
    { k: { en: 'Green', sw: 'Kijani' }, v: { en: 'The land: its beauty, farms and forests.', sw: 'Ardhi: uzuri wake, mashamba na misitu.' } },
    { k: { en: 'The black star', sw: 'Nyota nyeusi' }, v: { en: 'African freedom.', sw: 'Uhuru wa Afrika.' } },
  ],
  flagDone: { en: 'Theodosia Okoh designed it. Its red, gold and green are Ethiopia’s colours, turned upside down.', sw: 'Theodosia Okoh aliibuni. Rangi zake nyekundu, dhahabu na kijani ni rangi za Ethiopia, zilizopinduliwa juu chini.' },
};

export const question = {
  q: { en: 'What did Ghana’s independence change?', sw: 'Uhuru wa Ghana ulibadilisha nini?' },
  options: [
    { en: 'It showed the rest of Africa that colonial rule could be ended, and fast.', sw: 'Ulionyesha Afrika yote kwamba utawala wa kikoloni ungeweza kukomeshwa, tena haraka.', src: 'Bourret 1960, p. 202; Birmingham 1998, pp. 18–19' },
    { en: 'It brought ordinary people (veterans, farmers, market women, the young) into politics.', sw: 'Uliwaingiza watu wa kawaida (wanajeshi wastaafu, wakulima, wanawake wa sokoni, vijana) katika siasa.', src: 'Rooney 1988, pp. 40–43; Fuller 2014, pp. 24–26' },
    { en: 'Not enough: within ten years Ghana had detention without trial and one party.', sw: 'Haukutosha: ndani ya miaka kumi Ghana ilikuwa na kuweka watu kizuizini bila kesi na chama kimoja.', src: 'Birmingham 1998, pp. 84–87; Mazrui 1966, pp. 9–17' },
  ],
  answer: { en: 'All three can be argued from the evidence. Nkrumah promised to show that Africans could rule themselves “with efficiency and tolerance”. How would you judge whether a country has kept that promise?', sw: 'Yote matatu yanaweza kutetewa kwa ushahidi. Nkrumah aliahidi kuonyesha kwamba Waafrika wanaweza kujitawala “kwa ufanisi na uvumilivu”. Ungepimaje kama nchi imetimiza ahadi hiyo?' },
};

export const scenes: Scene[] = [
  {
    id: 'colony', name: { en: 'The Gold Coast', sw: 'Gold Coast' }, date: { en: '1946–1947', sw: '1946–1947' }, place: { en: 'A British colony in West Africa', sw: 'Koloni la Uingereza Afrika Magharibi' },
    on: ['names', 'border'], view: 'full', cam: COLONY, mood: 0.15, src: 'McLaughlin & Owusu-Ansah 1994; Rooney 1988, pp. 26–31; Kwame Nkrumah (Wikipedia)',
    note: { en: 'The line shows Ghana’s border today; in the 1940s British Togoland, in the east, was run alongside the colony. Cocoa trees and sacks are placed for illustration.', sw: 'Mstari unaonyesha mpaka wa Ghana wa leo; katika miaka ya 1940 Togoland ya Uingereza, upande wa mashariki, ilisimamiwa pamoja na koloni. Miti na magunia ya kakao yamewekwa kwa mfano.' },
    beats: [
      { text: { en: 'On the coast of West Africa, Britain ruled a colony it called the Gold Coast. By the late 1940s its farmers grew more than half of the world’s cocoa.', sw: 'Kwenye pwani ya Afrika Magharibi, Uingereza ilitawala koloni ililoliita Gold Coast. Kufikia mwishoni mwa miaka ya 1940 wakulima wake walilima zaidi ya nusu ya kakao yote duniani.' }, on: ['cocoa', 'pl-kumasi', 'pl-accra'], fx: 'rise' },
      { text: { en: 'In 1946 a new constitution gave Africans a majority on the colony’s council, but real power stayed with the British governor. In 1947 lawyers and businessmen formed a party to press for self-government, the United Gold Coast Convention.', sw: 'Mwaka 1946 katiba mpya iliwapa Waafrika wingi katika baraza la koloni, lakini mamlaka halisi yalibaki kwa gavana Mwingereza. Mwaka 1947 wanasheria na wafanyabiashara waliunda chama cha kudai kujitawala, United Gold Coast Convention.' }, date: { en: '1946–1947', sw: '1946–1947' }, on: ['pl-accra', 'pl-saltpond'], cam: COAST },
      { text: { en: 'They hired a young organiser just back from years of study and politics in America and Britain: Kwame Nkrumah. He started work at Saltpond in December 1947.', sw: 'Waliajiri mratibu kijana aliyekuwa amerudi kutoka miaka kumi na miwili Marekani na Uingereza: Kwame Nkrumah. Alianza kazi Saltpond Desemba 1947.' }, date: { en: 'December 1947', sw: 'Desemba 1947' }, on: ['pl-accra', 'pl-saltpond', 'nk-saltpond'] },
    ],
  },
  {
    id: 'march', name: { en: 'The road to the castle', sw: 'Njia ya kwenda ngomeni' }, date: { en: '28 February 1948', sw: '28 Februari 1948' }, place: { en: 'Accra', sw: 'Accra' },
    on: ['acc-names', 'castle', 'fort'], view: 'full', cam: ACCRA, mood: 0.35, src: 'Rooney 1988, pp. 38–39; Convention People’s Party (Wikipedia); Big Six (Ghana) (Wikipedia); McLaughlin & Owusu-Ansah 1994',
    note: { en: 'The castle and the fort are at their real places. The route of the march, the crossroads and the people are approximate.', sw: 'Ngome na boma viko mahali vilipo kweli. Njia ya maandamano, makutano ya barabara na watu ni takriban.' },
    beats: [
      { text: { en: 'Accra, the capital. The governor ruled from Christiansborg Castle, an old European fort on the shore.', sw: 'Accra, mji mkuu. Gavana alitawala kutoka Ngome ya Christiansborg, boma la zamani la Wazungu ufukweni.' }, on: ['castle-l'] },
      { text: { en: 'In early 1948 the colony was angry.', sw: 'Mwanzoni mwa mwaka 1948 koloni lilikuwa na hasira.' }, on: ['castle-l'], interact: 'grievances' },
      { text: { en: 'On 28 February, ex-servicemen marched to the castle to hand the governor a petition. At the Christiansborg crossroads, armed police under a British officer, Superintendent Colin Imray, blocked the road.', sw: 'Tarehe 28 Februari, wanajeshi wastaafu waliandamana kwenda ngomeni kumkabidhi gavana ombi lao. Kwenye makutano ya Christiansborg, polisi wenye silaha chini ya afisa Mwingereza, Superintendent Colin Imray, walifunga barabara.' }, date: { en: '28 February 1948', sw: '28 Februari 1948' }, on: ['castle-l', 'march', 'march-l', 'police', 'police-l'], cam: MARCH },
      { text: { en: 'The marchers would not turn back. Shots were fired. Sergeant Adjetey, Private Odartey Lamptey and Corporal Attipoe were killed.', sw: 'Waandamanaji walikataa kurudi. Risasi zilifyatuliwa. Sajenti Adjetey, Private Odartey Lamptey na Koplo Attipoe waliuawa.' }, on: ['castle-l', 'march', 'police', 'three'], fx: 'static' },
    ],
  },
  {
    id: 'riots', name: { en: 'The Big Six', sw: 'Sita Wakuu' }, date: { en: 'March–April 1948', sw: 'Machi–Aprili 1948' }, place: { en: 'The Gold Coast', sw: 'Gold Coast' },
    on: ['border', 'pl-accra'], view: 'full', cam: COLONY, mood: 0.4, src: 'Rooney 1988, pp. 38–43; Birmingham 1998, pp. 18–19; Addo 1997, pp. 85–87; Convention People’s Party (Wikipedia); Big Six (Ghana) (Wikipedia)',
    beats: [
      { text: { en: 'News of the shooting set off days of rioting in Accra, and it spread to other towns. The governor declared a state of emergency.', sw: 'Habari za ufyatuaji risasi zilizua siku kadhaa za ghasia Accra, na zikaenea hadi miji mingine. Gavana alitangaza hali ya hatari.' }, on: ['riot', 'names'], fx: 'booms' },
      { text: { en: 'The British blamed the UGCC. They arrested six of its leaders, “the Big Six”, Nkrumah among them, and held them far from Accra until April.', sw: 'Waingereza walilaumu UGCC. Waliwakamata viongozi wake sita, “Sita Wakuu”, Nkrumah akiwemo, na kuwashikilia mbali na Accra hadi Aprili.' }, on: ['riot', 'big6', 'names'] },
      { text: { en: 'Nkrumah’s biographer David Birmingham put it this way: the “model colony” had seen a riot. “The African Revolution had begun.”', sw: 'Mwandishi wa wasifu wa Nkrumah, David Birmingham, alisema hivi: “koloni la mfano” lilikuwa limeshuhudia ghasia. “Mapinduzi ya Afrika yalikuwa yameanza.”' }, cam: AFRICA },
    ],
  },
  {
    id: 'cpp', name: { en: 'A party for the masses', sw: 'Chama cha umma' }, date: { en: '12 June 1949', sw: '12 Juni 1949' }, place: { en: 'The Old Polo Ground, Accra', sw: 'Uwanja wa Polo wa Zamani, Accra' },
    on: ['acc-names', 'castle', 'fort', 'polo-l'], view: 'full', cam: POLOC, mood: 0.2, src: 'Rooney 1988, pp. 40–43; Addo 1997, pp. 86–88; Biney 2011, pp. 29–45; Fuller 2014, pp. 24–26; Hagan 1992',
    note: { en: 'About 60,000 people is an estimate. The crowd on the map is illustrative.', sw: 'Takriban watu 60,000 ni makadirio. Umati kwenye ramani ni mfano.' },
    beats: [
      { text: { en: 'The UGCC’s leaders blamed Nkrumah for the riots. He built his own following: students, ex-servicemen and market women, under a new slogan, “Self-Government Now”.', sw: 'Viongozi wa UGCC walimlaumu Nkrumah kwa ghasia. Alijenga wafuasi wake mwenyewe: wanafunzi, wanajeshi wastaafu na wanawake wa sokoni, chini ya kauli mbiu mpya, “Kujitawala Sasa”.' } },
      { text: { en: 'On 12 June 1949, before a crowd of about 60,000 at the Old Polo Ground, he launched the Convention People’s Party.', sw: 'Tarehe 12 Juni 1949, mbele ya umati wa takriban watu 60,000 katika Uwanja wa Polo wa Zamani, alizindua Convention People’s Party.' }, date: { en: '12 June 1949', sw: '12 Juni 1949' }, on: ['crowd', 'platform'], fx: 'rise' },
      { text: { en: 'Its symbol was a red cockerel. Its colours, red, white and green, went onto clothes, flags, vans and houses. Earlier politics had reached only the educated few; the CPP went to everyone.', sw: 'Nembo yake ilikuwa jogoo jekundu. Rangi zake, nyekundu, nyeupe na kijani, ziliwekwa kwenye nguo, bendera, magari na nyumba. Siasa za awali zilifikia wasomi wachache tu; CPP iliwafikia wote.' }, on: ['crowd', 'platform', 'cockerel'] },
    ],
  },
  {
    id: 'prison', name: { en: 'From prison to power', sw: 'Kutoka gerezani hadi madarakani' }, date: { en: '1950–1951', sw: '1950–1951' }, place: { en: 'James Fort, Accra', sw: 'Boma la James, Accra' },
    on: ['acc-names', 'castle', 'fort'], view: 'full', cam: FORTC, mood: 0.35, src: 'Rooney 1988, pp. 55–61; Birmingham 1998, pp. 34–35; Bourret 1960, pp. 175–177',
    beats: [
      { text: { en: 'In January 1950 Nkrumah called for “Positive Action”: a general strike to press for an elected assembly to write a new constitution. The strike turned violent.', sw: 'Januari 1950 Nkrumah aliitisha “Hatua Chanya”: mgomo mkuu wa kudai bunge la kuchaguliwa la kuandika katiba mpya. Mgomo uligeuka kuwa wa vurugu.' }, date: { en: 'January 1950', sw: 'Januari 1950' } },
      { text: { en: 'On 22 January he was arrested and jailed in James Fort with common criminals, sentenced to three years in all.', sw: 'Tarehe 22 Januari alikamatwa na kufungwa katika Boma la James pamoja na wahalifu wa kawaida, akahukumiwa miaka mitatu kwa jumla.' }, date: { en: '22 January 1950', sw: '22 Januari 1950' }, on: ['fort-l'], fx: 'boom' },
      { text: { en: 'From his cell he stood for an Accra seat. The party ran the campaign without him, with vans and loudspeakers across the country.', sw: 'Akiwa gerezani aligombea kiti cha Accra. Chama kiliendesha kampeni bila yeye, kwa magari na vipaza sauti kote nchini.' }, on: ['fort-l', 'ballots'] },
      { text: { en: 'In February 1951 the CPP won by a landslide. Nkrumah walked out of prison on 12 February; the next day the governor asked him to form a government.', sw: 'Februari 1951 CPP ilishinda kwa kishindo. Nkrumah alitoka gerezani tarehe 12 Februari; siku iliyofuata gavana alimwomba aunde serikali.' }, date: { en: 'February 1951', sw: 'Februari 1951' }, on: ['fort-l', 'castle-l', 'walk'], cam: { at: [-0.195, 5.54], dist: 3.6, az: 345, tilt: 36 }, fx: 'chime' },
    ],
  },
  {
    id: 'road', name: { en: 'One country or many?', sw: 'Nchi moja au nyingi?' }, date: { en: '1952–1956', sw: '1952–1956' }, place: { en: 'The Gold Coast and Togoland', sw: 'Gold Coast na Togoland' },
    on: ['names', 'border', 'pl-accra', 'pl-kumasi'], view: 'full', cam: NATION, mood: 0.25, src: 'Bourret 1960, pp. 183–191; McLaughlin & Owusu-Ansah 1994; Birmingham 1998, p. 58; Owusu-Ansah 2014, p. lii',
    beats: [
      { text: { en: 'Nkrumah became prime minister in 1952, but Britain still held the last word. The next steps were won at the ballot box.', sw: 'Nkrumah akawa waziri mkuu mwaka 1952, lakini Uingereza bado ilikuwa na kauli ya mwisho. Hatua zilizofuata zilishindwa kupitia sanduku la kura.' }, date: { en: '1952–1956', sw: '1952–1956' }, on: ['ballots-n'], interact: 'votes' },
      { text: { en: 'Not everyone agreed. In Ashanti, around Kumasi, the National Liberation Movement wanted a federation.', sw: 'Si kila mtu alikubali. Huko Ashanti, karibu na Kumasi, National Liberation Movement ilitaka shirikisho.' }, on: ['nlm'], interact: 'federal' },
      { text: { en: 'In May 1956 the people of British Togoland, to the east, voted in a UN plebiscite to join the Gold Coast. Some Ewe in the south opposed it.', sw: 'Mei 1956 watu wa Togoland ya Uingereza, upande wa mashariki, walipiga kura katika kura ya maoni ya Umoja wa Mataifa kujiunga na Gold Coast. Baadhi ya Waewe wa kusini walipinga.' }, date: { en: 'May 1956', sw: 'Mei 1956' }, on: ['togo'] },
    ],
  },
  {
    id: 'midnight', name: { en: 'Free forever', sw: 'Huru milele' }, date: { en: 'Midnight, 5–6 March 1957', sw: 'Usiku wa manane, 5–6 Machi 1957' }, place: { en: 'The Old Polo Ground, Accra', sw: 'Uwanja wa Polo wa Zamani, Accra' },
    on: ['acc-names', 'castle', 'fort', 'polo-l', 'crowd', 'platform'], view: 'full', cam: POLOC, sky: 'night', mood: 0.1, src: 'Rooney 1988, pp. 4–6; Convention People’s Party (Wikipedia); Fuller 2014, pp. 29–33',
    note: { en: 'The crowd, the stage and the flagpoles are illustrative.', sw: 'Umati, jukwaa na milingoti ya bendera ni mfano.' },
    beats: [
      { text: { en: 'Midnight, 5 to 6 March 1957. Tens of thousands of people filled the Old Polo Ground. The British flag came down.', sw: 'Usiku wa manane, tarehe 5 kuamkia 6 Machi 1957. Makumi ya maelfu ya watu walijaa Uwanja wa Polo wa Zamani. Bendera ya Uingereza ilishushwa.' }, date: { en: 'Midnight, 5–6 March 1957', sw: 'Usiku wa manane, 5–6 Machi 1957' }, on: ['flag-uk'] },
      { text: { en: 'Ghana’s flag went up, and Nkrumah told the crowd: “Ghana will be free forever.”', sw: 'Bendera ya Ghana ilipandishwa, na Nkrumah akauambia umati: “Ghana itakuwa huru milele.”' }, on: ['flag-gh', 'leader'], fx: 'chime' },
      { text: { en: 'The crowd shouted “Freedom!”', sw: 'Umati ulipiga kelele “Uhuru!”' }, on: ['flag-gh', 'leader'], interact: 'flag' },
    ],
  },
  {
    id: 'example', name: { en: 'An example to Africa', sw: 'Mfano kwa Afrika' }, date: { en: '6 March 1957', sw: '6 Machi 1957' }, place: { en: 'Accra and the world', sw: 'Accra na dunia' },
    on: ['pl-accra'], view: 'full', cam: AFRICA, sky: 'dawn', mood: 0.15, src: 'Bourret 1960, p. 202; Rooney 1988, pp. 4–6; Kwame Nkrumah (Wikipedia)',
    beats: [
      { text: { en: 'Ghana was the first of Britain’s African colonies to win independence with majority rule. Over 100 reporters came; guests included US Vice-President Richard Nixon and the UN’s Ralph Bunche.', sw: 'Ghana ilikuwa koloni la kwanza la Uingereza barani Afrika kupata uhuru wenye utawala wa walio wengi. Waandishi wa habari zaidi ya 100 walifika; wageni walijumuisha Makamu wa Rais wa Marekani Richard Nixon na Ralph Bunche wa Umoja wa Mataifa.' }, on: ['world'], fx: 'rise' },
      { text: { en: 'In parliament that day Nkrumah said Ghana had “a duty to prove to the world that Africans can conduct their own affairs with efficiency and tolerance … We must set an example to all Africa.”', sw: 'Bungeni siku hiyo Nkrumah alisema Ghana ilikuwa na “wajibu wa kuithibitishia dunia kwamba Waafrika wanaweza kuendesha mambo yao wenyewe kwa ufanisi na uvumilivu … Ni lazima tuwe mfano kwa Afrika yote.”' }, on: ['world'] },
    ],
  },
  {
    id: 'after', name: { en: 'After freedom', sw: 'Baada ya uhuru' }, date: { en: '1958–1966', sw: '1958–1966' }, place: { en: 'Ghana', sw: 'Ghana' },
    on: ['names', 'border', 'pl-accra'], view: 'full', cam: NATION, mood: 0.4, src: 'Birmingham 1998, pp. 84–87; Mazrui 1966, pp. 9–17; Kwame Nkrumah (Wikipedia)',
    beats: [
      { text: { en: 'The promise was hard to keep. In 1958 a new law let the government jail people for up to five years without trial. In 1964 Ghana became a one-party state.', sw: 'Ahadi ilikuwa ngumu kutimiza. Mwaka 1958 sheria mpya iliruhusu serikali kuwafunga watu hadi miaka mitano bila kesi. Mwaka 1964 Ghana ikawa nchi ya chama kimoja.' }, date: { en: '1958–1964', sw: '1958–1964' } },
      { text: { en: 'In February 1966, while Nkrumah was abroad, the army and police overthrew him. Yet the black star still flies on Ghana’s flag, and 6 March is still Independence Day.', sw: 'Februari 1966, Nkrumah akiwa nje ya nchi, jeshi na polisi walimpindua. Hata hivyo nyota nyeusi bado inapepea kwenye bendera ya Ghana, na tarehe 6 Machi bado ni Siku ya Uhuru.' }, date: { en: '1966', sw: '1966' } },
    ],
  },
  {
    id: 'question', name: { en: 'Your turn', sw: 'Zamu yako' }, date: { en: 'Think about it', sw: 'Fikiria' }, place: { en: '', sw: '' },
    on: ['names', 'border', 'pl-accra'], view: 'full', cam: INTRO, mood: 0.1, src: 'Bourret 1960, p. 202; Rooney 1988, pp. 40–43; Birmingham 1998, pp. 84–87',
    beats: [{ text: question.q, interact: 'question' }],
  },
];
