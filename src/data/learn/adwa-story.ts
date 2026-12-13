/**
 * The Battle of Adwa, 1896, as a short interactive 3D story (/learn/battle-of-adwa).
 * One or two short sentences per screen, in English and Kiswahili. `src` keys match the bibliography in src/data/learn/adwa.ts.
 * `cam` is a 3D camera shot: the point to look at [lon, lat], distance in km, compass bearing of the camera from that point
 * (0 = from the south, looking north) and tilt above the horizon in degrees. `sky` sets the light: day (default), dawn or night.
 * Battlefield positions are approximate and for illustration only. The Kiswahili is a first draft for a native speaker to check.
 */
type T = { en: string; sw: string };
export type Cam = { at: [number, number]; dist: number; az: number; tilt: number };
export type Beat = { text: T; date?: T; on?: string[]; cam?: Cam; sky?: 'day' | 'dawn' | 'night'; fx?: 'boom' | 'booms' | 'chime' | 'rise' | 'static' | 'gun'; interact?: 'article' | 'muster' | 'march' | 'question' };
export type Scene = { id: string; name: T; date: T; place: T; on: string[]; view: 'full'; cam: Cam; sky?: 'day' | 'dawn' | 'night'; mood: number; src: string; note?: T; beats: Beat[] };

export const INTRO: Cam = { at: [39.2, 12.0], dist: 1150, az: 15, tilt: 52 };
const HORN: Cam = { at: [39.3, 12.4], dist: 980, az: 10, tilt: 48 };
const NORTH: Cam = { at: [39.2, 14.4], dist: 420, az: 20, tilt: 42 };
const TIGRAY: Cam = { at: [39.25, 13.6], dist: 330, az: 205, tilt: 38 };
const FIELD: Cam = { at: [38.955, 14.185], dist: 34, az: 150, tilt: 34 };
const FIELD_E: Cam = { at: [38.945, 14.17], dist: 30, az: 75, tilt: 30 };
const FIELD_HI: Cam = { at: [38.95, 14.18], dist: 46, az: 160, tilt: 55 };

export const ui = {
  title: { en: 'The Battle of Adwa', sw: 'Vita vya Adwa' },
  sub: { en: 'Ethiopia · 1 March 1896', sw: 'Ethiopia · 1 Machi 1896' },
  tagline: { en: 'The day an African army defeated a European invasion, and kept its country free. A 3D story, about 7 minutes, with sound.', sw: 'Siku jeshi la Kiafrika lilishinda uvamizi wa Ulaya, na kuiweka nchi yake huru. Hadithi ya 3D, takriban dakika 7, pamoja na sauti.' },
  quoteNote: { en: 'Quotations are translated from the original languages by the sources named.', sw: 'Nukuu zimetafsiriwa kutoka lugha asili na vyanzo vilivyotajwa.' },
  drag: { en: 'Drag to turn the view. Scroll to zoom.', sw: 'Buruta kugeuza mandhari. Sogeza kukuza.' },
  // Article 17
  artQ: { en: 'Article 17 of the Treaty of Wuchale. Tap each version.', sw: 'Ibara ya 17 ya Mkataba wa Wuchale. Gusa kila toleo.' },
  art: [
    { k: 'am', n: { en: 'The Amharic version', sw: 'Toleo la Kiamhari' }, v: { en: 'The Emperor could use the Italian government for his dealings with other powers, if he wished.', sw: 'Mfalme angeweza kutumia serikali ya Italia katika mahusiano yake na mataifa mengine, akitaka.' } },
    { k: 'it', n: { en: 'The Italian version', sw: 'Toleo la Kiitaliano' }, v: { en: '“consente di servirsi…”: the Emperor consents to use the Italian government for all such dealings. Italy read this as compulsory.', sw: '“consente di servirsi…”: Mfalme anakubali kutumia serikali ya Italia kwa mahusiano hayo yote. Italia ilisoma hili kama lazima.' } },
  ],
  artDone: { en: 'One article, two meanings. Italy told Europe that Ethiopia was now its protectorate. Menelik refused.', sw: 'Ibara moja, maana mbili. Italia iliiambia Ulaya kwamba Ethiopia sasa ni nchi lindwa yake. Menelik alikataa.' },
  // Mustering the army
  musterHint: { en: 'Drag to gather Menelik’s army.', sw: 'Buruta kukusanya jeshi la Menelik.' },
  musterYears: { en: 'Sep 1895|Oct 1895|Nov 1895|Dec 1895|Jan 1896|Feb 1896', sw: 'Sep 1895|Okt 1895|Nov 1895|Des 1895|Jan 1896|Feb 1896' },
  musterDone: { en: 'Between 73,000 and over 100,000 soldiers: about five times the Italian force.', sw: 'Kati ya askari 73,000 na zaidi ya 100,000: takriban mara tano ya jeshi la Italia.' },
  // The night march
  marchHint: { en: 'Drag through the night.', sw: 'Buruta katika usiku.' },
  marchYears: { en: 'Midnight|1 a.m.|2 a.m.|3 a.m.|4 a.m.|5 a.m.|Dawn', sw: 'Saa 6 usiku|Saa 7 usiku|Saa 8 usiku|Saa 9 usiku|Saa 10 alfajiri|Saa 11 alfajiri|Mapambazuko' },
  marchDone: { en: 'By dawn the brigades were miles apart, on rough ground they did not know.', sw: 'Kufikia mapambazuko vikosi vilikuwa maili kadhaa mbali mbali, kwenye ardhi ngumu wasiyoijua.' },
  marchNote: { en: 'Positions and routes are approximate.', sw: 'Mahali na njia ni za makadirio.' },
};

export const question = {
  q: { en: 'Why did Ethiopia win at Adwa?', sw: 'Kwa nini Ethiopia ilishinda Adwa?' },
  options: [
    { en: 'Preparation: a united army with modern rifles and artillery.', sw: 'Maandalizi: jeshi lililoungana lenye bunduki za kisasa na mizinga.', src: 'McLachlan 2011, pp. 22, 42; Uhlig 2003, p. 108' },
    { en: 'Leadership: Menelik, Taytu and the rases knew the ground and moved fast.', sw: 'Uongozi: Menelik, Taytu na makamanda wao waliijua ardhi na walisonga haraka.', src: 'Hailemelekot 1998, pp. 154–160; UNESCO 2015' },
    { en: 'Italian mistakes: poor maps, a divided night march and an attack ordered from Rome.', sw: 'Makosa ya Italia: ramani mbovu, matembezi ya usiku yaliyogawanyika na shambulio lililoamriwa kutoka Roma.', src: 'Prouty 1986, p. 155; Hailemelekot 1998, p. 153; Uhlig 2003, p. 109' },
  ],
  answer: { en: 'Historians weigh all three. Many stress that Ethiopia’s victory was earned, not handed to it by Italian errors. Which matters most to you, and why?', sw: 'Wanahistoria wanapima yote matatu. Wengi wanasisitiza kwamba ushindi wa Ethiopia ulipatikana kwa juhudi, si kwa makosa ya Italia pekee. Kwako lipi ni muhimu zaidi, na kwa nini?' },
};

export const scenes: Scene[] = [
  {
    id: 'scramble', name: { en: 'The scramble', sw: 'Kinyang’anyiro' }, date: { en: '1880s', sw: 'Miaka ya 1880' }, place: { en: 'The Horn of Africa', sw: 'Pembe ya Afrika' },
    on: ['names'], view: 'full', cam: HORN, mood: 0.2, src: 'Wikipedia 2026a; Uhlig 2003, pp. 107–108',
    beats: [
      { text: { en: 'By the 1880s European powers were dividing Africa between them. Italy took the Red Sea coast, which it called Eritrea.', sw: 'Kufikia miaka ya 1880 mataifa ya Ulaya yalikuwa yakigawana Afrika. Italia ilichukua pwani ya Bahari ya Shamu, iliyoiita Eritrea.' }, on: ['eritrea', 'pl-massawa', 'pl-asmara'], cam: NORTH },
      { text: { en: 'Inland lay the mountains of Ethiopia, ruled by the Emperor Menelik II and the Empress Taytu Betul.', sw: 'Ndani zaidi kulikuwa na milima ya Ethiopia, iliyotawaliwa na Mfalme Menelik II na Malkia Taytu Betul.' }, on: ['menelik'], fx: 'chime', cam: { at: [39.0, 10.6], dist: 900, az: 10, tilt: 48 } },
    ],
  },
  {
    id: 'treaty', name: { en: 'Two treaties in one', sw: 'Mikataba miwili ndani ya mmoja' }, date: { en: '2 May 1889', sw: '2 Mei 1889' }, place: { en: 'Wuchale', sw: 'Wuchale' },
    on: ['names', 'pl-wuchale'], view: 'full', cam: { at: [39.6, 11.6], dist: 260, az: 345, tilt: 40 }, mood: 0.3, src: 'Rubenson 1964; Giglio 1965; UNESCO 2015',
    beats: [
      { text: { en: 'On 2 May 1889 Menelik and Italy signed a treaty of friendship at Wuchale, in Amharic and in Italian.', sw: 'Tarehe 2 Mei 1889 Menelik na Italia walitia saini mkataba wa urafiki huko Wuchale, kwa Kiamhari na kwa Kiitaliano.' }, on: ['treaty'] },
      { text: { en: 'But the two texts did not say the same thing.', sw: 'Lakini maandishi hayo mawili hayakusema kitu kimoja.' }, on: ['treaty'], interact: 'article' },
      { text: { en: 'Empress Taytu was among the hardest against Italy. The treaty became the cause of war.', sw: 'Malkia Taytu alikuwa miongoni mwa waliopinga Italia kwa nguvu zaidi. Mkataba ukawa chanzo cha vita.' }, on: ['treaty', 'taytu'] },
    ],
  },
  {
    id: 'war', name: { en: 'Invasion', sw: 'Uvamizi' }, date: { en: '1895', sw: '1895' }, place: { en: 'Tigray', sw: 'Tigray' },
    on: ['names', 'pl-mekele', 'pl-adigrat', 'pl-alagi'], view: 'full', cam: TIGRAY, mood: 0.6, src: 'Wikipedia 2026a; Uhlig 2003, pp. 108–109; Henze 2000, p. 167; McLachlan 2011, pp. 22, 42',
    beats: [
      { text: { en: 'In 1895 Italian forces marched south from Eritrea and occupied much of Tigray.', sw: 'Mwaka 1895 majeshi ya Italia yalisonga kusini kutoka Eritrea na kuteka sehemu kubwa ya Tigray.' }, on: ['eritrea', 'invade'], fx: 'booms' },
      { text: { en: 'In September Menelik sent out a call to arms to the whole country. Armies set out from every province.', sw: 'Mwezi Septemba Menelik alitoa wito wa vita kwa nchi nzima. Majeshi yalianza safari kutoka kila jimbo.' }, date: { en: 'September 1895', sw: 'Septemba 1895' }, on: ['pl-addis'], cam: { at: [39.3, 11.6], dist: 1000, az: 10, tilt: 50 }, interact: 'muster' },
      { text: { en: 'On 7 December, at Amba Alagi, Ras Makonnen’s vanguard overran an Italian force on a mountain fortress.', sw: 'Tarehe 7 Desemba, huko Amba Alagi, kikosi cha mbele cha Ras Makonnen kilishinda jeshi la Italia kwenye ngome ya mlimani.' }, date: { en: '7 December 1895', sw: '7 Desemba 1895' }, on: ['alagi'], cam: { at: [39.53, 12.98], dist: 60, az: 30, tilt: 30 }, fx: 'gun' },
    ],
  },
  {
    id: 'mekele', name: { en: 'The water of Mekelle', sw: 'Maji ya Mekelle' }, date: { en: 'January 1896', sw: 'Januari 1896' }, place: { en: 'Mekelle', sw: 'Mekelle' },
    on: ['names', 'pl-mekele'], view: 'full', cam: { at: [39.47, 13.5], dist: 55, az: 200, tilt: 32 }, mood: 0.5, src: 'Prouty 1986, pp. 144–151; Marcus 1995, p. 167',
    beats: [
      { text: { en: 'Italian soldiers held a fort at Mekelle. The Ethiopians cut off its water. On 21 January 1896 the garrison gave up.', sw: 'Askari wa Italia walishikilia ngome huko Mekelle. Waethiopia walikata maji yake. Tarehe 21 Januari 1896 kikosi hicho kilijisalimisha.' }, on: ['fort'] },
      { text: { en: 'Menelik let them leave with their weapons, and moved his army west, towards the mountains around Adwa.', sw: 'Menelik aliwaruhusu waondoke na silaha zao, na akahamishia jeshi lake magharibi, kuelekea milima inayozunguka Adwa.' }, on: ['to-adwa', 'pl-adwa'], cam: { at: [39.15, 13.9], dist: 170, az: 200, tilt: 38 } },
    ],
  },
  {
    id: 'standoff', name: { en: 'Retreat or attack?', sw: 'Kurudi au kushambulia?' }, date: { en: '29 February 1896', sw: '29 Februari 1896' }, place: { en: 'The Italian camp', sw: 'Kambi ya Italia' },
    on: ['names', 'pl-adwa', 'camp-it', 'camp-et'], view: 'full', cam: FIELD_HI, sky: 'dawn', mood: 0.55, src: 'Uhlig 2003, p. 109; Marcus 1995, p. 170; Lewis 1988, p. 117',
    beats: [
      { text: { en: 'Both armies faced each other near Adwa, running short of food. Rome pressed the Italian commander, General Baratieri, to act.', sw: 'Majeshi yote mawili yalikabiliana karibu na Adwa, chakula kikipungua. Roma ilimshinikiza kamanda wa Italia, Jenerali Baratieri, achukue hatua.' } },
      { text: { en: 'On the evening of 29 February his generals argued for attack. One said: “Italy would prefer the loss of two or three thousand men to a dishonourable retreat.”', sw: 'Jioni ya tarehe 29 Februari majenerali wake walishauri kushambulia. Mmoja alisema Italia ingependelea kupoteza watu elfu mbili au tatu kuliko kurudi nyuma kwa aibu.' } },
    ],
  },
  {
    id: 'night', name: { en: 'The night march', sw: 'Matembezi ya usiku' }, date: { en: '1 March 1896, night', sw: '1 Machi 1896, usiku' }, place: { en: 'East of Adwa', sw: 'Mashariki mwa Adwa' },
    on: ['names', 'pl-adwa', 'camp-et'], view: 'full', cam: FIELD, sky: 'night', mood: 0.65, src: 'Marcus 1995, pp. 170, 173; Lewis 1988, pp. 116–117; Hailemelekot 1998, p. 153; Prouty 1986, p. 155',
    note: { en: 'Positions and routes on the 3D map are approximate.', sw: 'Mahali na njia kwenye ramani ya 3D ni za makadirio.' },
    beats: [
      { text: { en: 'After midnight about 15,000 to 18,000 Italian troops set off in four brigades, to seize the heights before Adwa.', sw: 'Baada ya saa sita usiku askari wa Italia wapatao 15,000 hadi 18,000 waliondoka kwa vikosi vinne, ili kuteka miinuko kabla ya Adwa.' }, on: ['march'], interact: 'march' },
      { text: { en: 'Their maps were poor. General Albertone followed the wrong pass and ended up far ahead, cut off from the rest.', sw: 'Ramani zao zilikuwa mbovu. Jenerali Albertone alifuata njia isiyo sahihi na kuishia mbele sana, akitengwa na wengine.' }, on: ['routes-it', 'brig'], cam: FIELD_HI },
    ],
  },
  {
    id: 'dawn', name: { en: 'Dawn', sw: 'Alfajiri' }, date: { en: '1 March 1896, 6 a.m.', sw: '1 Machi 1896, saa 12 asubuhi' }, place: { en: 'Adwa', sw: 'Adwa' },
    on: ['names', 'pl-adwa', 'brig', 'camp-et'], view: 'full', cam: FIELD_E, sky: 'dawn', mood: 0.85, src: 'Hailemelekot 1998, pp. 154–160; UNESCO 2015; McLachlan 2011, p. 15',
    beats: [
      { text: { en: 'Ethiopian scouts had already warned Ras Alula. As Menelik prayed at the church of St George, his commanders attacked Albertone.', sw: 'Wapelelezi wa Ethiopia walikuwa wamemwonya Ras Alula. Wakati Menelik akisali katika kanisa la Mtakatifu Giorgis, makamanda wake walimshambulia Albertone.' }, on: ['attack-1'], fx: 'gun' },
      { text: { en: 'When the first charges were thrown back, Empress Taytu and Ras Mengesha urged Menelik to send in his reserve: 25,000 men. Taytu commanded gunners of her own.', sw: 'Mashambulizi ya kwanza yaliporudishwa nyuma, Malkia Taytu na Ras Mengesha walimhimiza Menelik apeleke akiba yake: watu 25,000. Taytu aliongoza wapiga mizinga wake mwenyewe.' }, on: ['attack-1', 'reserve', 'taytu-f'], fx: 'booms' },
      { text: { en: 'By 8:30 Albertone’s brigade was breaking. He was captured.', sw: 'Kufikia saa 2:30 asubuhi kikosi cha Albertone kilikuwa kikivunjika. Alikamatwa.' }, on: ['attack-1', 'reserve', 'alb-broken'] },
    ],
  },
  {
    id: 'collapse', name: { en: 'The collapse', sw: 'Kuanguka' }, date: { en: '1 March 1896, midday', sw: '1 Machi 1896, mchana' }, place: { en: 'Adwa', sw: 'Adwa' },
    on: ['names', 'pl-adwa', 'brig', 'camp-et', 'alb-broken'], view: 'full', cam: FIELD_HI, mood: 0.9, src: 'Hailemelekot 1998, pp. 157, 162–170, 164',
    beats: [
      { text: { en: 'General Dabormida turned into a deep valley, opening a gap of about two miles. Ras Makonnen drove into it and cut him off.', sw: 'Jenerali Dabormida aliingia bonde refu, akiacha pengo la takriban maili mbili. Ras Makonnen aliingia katika pengo hilo na kumtenga.' }, on: ['gap', 'makonnen'], fx: 'gun' },
      { text: { en: 'Outflanked on both sides, the Italian centre gave way around noon. Ras Mikael’s Oromo cavalry rode down the retreat.', sw: 'Wakizungukwa pande zote mbili, kitovu cha jeshi la Italia kilivunjika karibu saa sita mchana. Wapanda farasi Waoromo wa Ras Mikael waliwafukuza waliokuwa wakikimbia.' }, on: ['gap', 'makonnen', 'cavalry', 'retreat'], cam: FIELD, fx: 'booms' },
    ],
  },
  {
    id: 'toll', name: { en: 'The cost', sw: 'Gharama' }, date: { en: 'March 1896', sw: 'Machi 1896' }, place: { en: 'Adwa', sw: 'Adwa' },
    on: ['names', 'pl-adwa', 'dim3'], view: 'full', cam: FIELD_HI, mood: 0.6, src: 'Berkeley 1903, p. 345; Caulk 2002, pp. 563, 566, 568; Uhlig 2003, p. 109; McLachlan 2011, p. 23',
    note: { en: 'Casualty figures differ between sources. We give the range.', sw: 'Takwimu za waliouawa zinatofautiana kati ya vyanzo. Tunatoa kiwango.' },
    beats: [
      { text: { en: 'About 6,000 Italian and Eritrean soldiers died and nearly 4,000 were captured. Between about 3,900 and 7,000 Ethiopians died.', sw: 'Takriban askari 6,000 wa Italia na Eritrea walikufa na karibu 4,000 walikamatwa. Kati ya Waethiopia takriban 3,900 na 7,000 walikufa.' }, on: ['memorial'] },
      { text: { en: 'Some 800 captured Eritrean soldiers, seen as traitors, were punished by amputation. Most Italian prisoners were treated well, though about 70 were killed in revenge.', sw: 'Askari 800 hivi wa Eritrea waliokamatwa, walioonekana kama wasaliti, waliadhibiwa kwa kukatwa viungo. Wafungwa wengi wa Kiitaliano walitendewa vyema, ingawa takriban 70 waliuawa kwa kulipiza kisasi.' }, on: ['memorial'] },
    ],
  },
  {
    id: 'peace', name: { en: 'Independence recognised', sw: 'Uhuru watambuliwa' }, date: { en: '1896', sw: '1896' }, place: { en: 'Rome and Addis Ababa', sw: 'Roma na Addis Ababa' },
    on: ['names', 'pl-addis', 'eritrea'], view: 'full', cam: HORN, mood: 0.2, src: 'Prouty 1986, pp. 159–161; Marcus 1995, pp. 174–177',
    beats: [
      { text: { en: 'In Italy, crowds protested in the streets. Prime Minister Crispi resigned on 9 March.', sw: 'Nchini Italia, umati uliandamana mitaani. Waziri Mkuu Crispi alijiuzulu tarehe 9 Machi.' }, date: { en: '9 March 1896', sw: '9 Machi 1896' } },
      { text: { en: 'Menelik did not push on into Eritrea. On 23 October 1896, in the Treaty of Addis Ababa, Italy cancelled the Wuchale treaty and recognised Ethiopia as fully independent.', sw: 'Menelik hakuendelea hadi Eritrea. Tarehe 23 Oktoba 1896, katika Mkataba wa Addis Ababa, Italia ilifuta mkataba wa Wuchale na kutambua Ethiopia kuwa huru kikamilifu.' }, date: { en: '23 October 1896', sw: '23 Oktoba 1896' }, on: ['peace-doc'], fx: 'chime' },
    ],
  },
  {
    id: 'legacy', name: { en: 'A beacon', sw: 'Mwanga' }, date: { en: 'After 1896', sw: 'Baada ya 1896' }, place: { en: 'Africa', sw: 'Afrika' },
    on: ['names', 'pl-addis', 'pl-adwa'], view: 'full', cam: INTRO, mood: 0.15, src: 'Pankhurst 1998, pp. 191–192; Roberts 1975, p. 740; Wikipedia 2026a',
    beats: [
      { text: { en: 'For many Africans, Ethiopia became “a beacon of independence in a continent almost entirely enslaved by European colonialism”.', sw: 'Kwa Waafrika wengi, Ethiopia ikawa mwanga wa uhuru katika bara ambalo karibu lote lilikuwa chini ya ukoloni wa Ulaya.' }, on: ['beacon'], fx: 'rise' },
      { text: { en: 'Italy invaded again in 1935 and occupied Ethiopia from 1936 to 1941. Today Ethiopians mark Adwa Victory Day every year, and the battle is remembered across Africa.', sw: 'Italia ilivamia tena mwaka 1935 na kuikalia Ethiopia kuanzia 1936 hadi 1941. Leo Waethiopia huadhimisha Siku ya Ushindi wa Adwa kila mwaka, na vita hivyo vinakumbukwa kote Afrika.' }, on: ['beacon'] },
    ],
  },
  {
    id: 'question', name: { en: 'Your turn', sw: 'Zamu yako' }, date: { en: 'Think about it', sw: 'Fikiria' }, place: { en: '', sw: '' },
    on: ['names', 'pl-adwa'], view: 'full', cam: FIELD_HI, mood: 0.1, src: 'McLachlan 2011, p. 22; Hailemelekot 1998, pp. 153–160; Prouty 1986, p. 155',
    beats: [{ text: question.q, interact: 'question' }],
  },
];
