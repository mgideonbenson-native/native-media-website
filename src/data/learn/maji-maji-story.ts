/**
 * The Maji Maji War as a short interactive story (/learn/maji-maji-war).
 * One or two short sentences per screen, in English and Kiswahili. `src` keys match the bibliography in src/data/learn/maji-maji.ts.
 * The Kiswahili is a first draft and should be checked by a native speaker.
 * `on` lists the map layers shown for a screen (layer ids are defined on the page). `view` lists the places the map frames:
 * a place id, or [lon, lat]. 'full' frames the story's area.
 */
type T = { en: string; sw: string };
export type Beat = { text: T; date?: T; on?: string[]; view?: (string | [number, number])[] | 'full'; fx?: 'boom' | 'booms' | 'chime' | 'rise' | 'gun'; interact?: 'maji' | 'uproot' | 'scorch' | 'question'; note?: T };
export type Scene = { id: string; name: T; date: T; place: T; on: string[]; view: (string | [number, number])[] | 'full'; mood: number; src: string; note?: T; beats: Beat[] };

const AFRICA: [number, number][] = [[-17, 36], [51, -34.5]];
const SOUTH: (string | [number, number])[] = ['dar', 'songea', 'lindi', 'ifakara', 'iringa'];

export const ui = {
  title: { en: 'The Maji Maji War', sw: 'Vita vya Maji Maji' },
  sub: { en: 'Southern Tanzania · July 1905', sw: 'Kusini mwa Tanzania · Julai 1905' },
  tagline: { en: 'Forced cotton, a sacred water, and a war against German rule that Tanzania still remembers. About 6 minutes, with sound.', sw: 'Pamba ya lazima, maji matakatifu, na vita dhidi ya utawala wa Kijerumani ambavyo Tanzania bado inavikumbuka. Takriban dakika 6, pamoja na sauti.' },
  key: { en: 'Orange: Maji Maji fighters · Blue: German colonial forces', sw: 'Rangi ya chungwa: wapiganaji wa Maji Maji · Bluu: majeshi ya kikoloni ya Kijerumani' },
  // interactions
  majiHint: { en: 'Tap each ingredient to add it to the gourd.', sw: 'Gusa kila kiambato ukiweke kwenye kibuyu.' },
  water: { en: 'Water', sw: 'Maji' },
  oil: { en: 'Castor oil', sw: 'Mafuta ya nyonyo' },
  millet: { en: 'Millet', sw: 'Mtama' },
  majiDone: { en: 'The war took its name from this water: maji.', sw: 'Vita vilipata jina lake kutokana na maji haya.' },
  uprootHint: { en: 'Tap the cotton plants on the map to pull them up, or use the button.', sw: 'Gusa mimea ya pamba kwenye ramani uing’oe, au tumia kitufe.' },
  uprootAll: { en: 'Uproot the cotton', sw: 'Ng’oa pamba' },
  uprootDone: { en: 'The war had begun.', sw: 'Vita vimeanza.' },
  scorchHint: { en: 'Drag to move through time.', sw: 'Buruta kusonga mbele kwa wakati.' },
  scorchYears: { en: 'Late 1905|Early 1906|Mid-1906|Late 1906|1907', sw: 'Mwishoni mwa 1905|Mwanzoni mwa 1906|Katikati ya 1906|Mwishoni mwa 1906|1907' },
  scorchDone: { en: 'Villages and crops destroyed. Famine followed: the Great Hunger.', sw: 'Vijiji na mazao viliharibiwa. Njaa kuu ikafuata.' },
  scorchNote: { en: 'Illustration: dots are not exact village locations.', sw: 'Mchoro: vitone si mahali halisi pa vijiji.' },
};

export const question = {
  q: { en: 'Was Maji Maji one war or many?', sw: 'Je, Maji Maji yalikuwa vita kimoja au vingi?' },
  options: [
    { en: 'One movement: many peoples united against colonial rule.', sw: 'Vuguvugu moja: watu wa makabila mengi waliungana dhidi ya ukoloni.', src: 'Iliffe 1967, p. 495; Mwakikagile 2000, p. 70' },
    { en: 'Many local revolts, each with its own reasons.', sw: 'Maasi mengi ya kienyeji, kila moja na sababu zake.', src: 'Redmond 1975' },
    { en: 'A revolt against forced cotton growing and colonial burdens.', sw: 'Uasi dhidi ya kilimo cha lazima cha pamba na mizigo ya kikoloni.', src: 'Iliffe 1969, p. 23; Sunseri 2000, p. 569' },
  ],
  answer: { en: 'Historians have argued for each. John Iliffe saw a mass movement born of peasant grievances and spread by prophecy; others see many separate revolts. What do you think, and why?', sw: 'Wanahistoria wametetea kila moja. John Iliffe aliona vuguvugu la umma lililotokana na manung’uniko ya wakulima na kuenezwa na unabii; wengine wanaona maasi mengi tofauti. Wewe unaonaje, na kwa nini?' },
};

export const scenes: Scene[] = [
  {
    id: 'colony', name: { en: 'A German colony', sw: 'Koloni la Kijerumani' }, date: { en: '1880s', sw: 'Miaka ya 1880' }, place: { en: 'German East Africa', sw: 'Afrika Mashariki ya Kijerumani' },
    on: ['names'], view: AFRICA, mood: 0, src: 'Wikipedia 2026a; Natermann 2018, p. 59',
    beats: [
      { text: { en: 'In the 1880s, European powers carved up Africa. Germany claimed the land that is now mainland Tanzania, Rwanda and Burundi.', sw: 'Katika miaka ya 1880, mataifa ya Ulaya yaligawana Afrika. Ujerumani ilichukua ardhi ambayo leo ni Tanzania Bara, Rwanda na Burundi.' }, on: ['gea', 'c-DEU'], view: [[-17, 56], [51, -34.5]] },
      { text: { en: 'German control was thin. They built forts across the country and ruled through force.', sw: 'Udhibiti wa Wajerumani ulikuwa dhaifu. Walijenga ngome kote nchini na kutawala kwa nguvu.' }, date: { en: '1890s', sw: 'Miaka ya 1890' }, on: ['gea', 'forts', 'pl-dar', 'pl-kilwa', 'pl-mahenge', 'pl-songea', 'pl-iringa'], view: SOUTH },
    ],
  },
  {
    id: 'cotton', name: { en: 'Taxes and cotton', sw: 'Kodi na pamba' }, date: { en: '1898', sw: '1898' }, place: { en: 'Southern Tanzania', sw: 'Kusini mwa Tanzania' },
    on: ['names', 'forts', 'pl-dar', 'pl-kilwa', 'pl-mahenge', 'pl-songea'], view: SOUTH, mood: 0.15, src: 'Wikipedia 2026a; Iliffe 1969, p. 23',
    beats: [
      { text: { en: 'In 1898 Germany introduced a head tax, and forced people to work building roads.', sw: 'Mwaka 1898 Ujerumani ilianzisha kodi ya kichwa, na kuwalazimisha watu kufanya kazi ya kujenga barabara.' }, on: ['roads'] },
      { text: { en: 'In 1902 the governor, Gustav Adolf von Götzen, ordered villages to grow cotton for export. Each village had a quota.', sw: 'Mwaka 1902 gavana, Gustav Adolf von Götzen, aliamuru vijiji vilime pamba ya kuuza nje. Kila kijiji kilipewa kiwango cha lazima.' }, date: { en: '1902', sw: '1902' }, on: ['cotton-fields'] },
      { text: { en: 'Cotton needs a lot of water, and much of the land was too dry. Village headmen had to drive the work, which set them against their own people.', sw: 'Pamba inahitaji maji mengi, na sehemu kubwa ya ardhi ilikuwa kame mno. Wakuu wa vijiji walilazimika kusimamia kazi, jambo lililowagombanisha na watu wao.' }, date: { en: '1902', sw: '1902' }, on: ['cotton-fields'] },
    ],
  },
  {
    id: 'hardship', name: { en: 'Hard times', sw: 'Nyakati ngumu' }, date: { en: '1905', sw: '1905' }, place: { en: 'Southern Tanzania', sw: 'Kusini mwa Tanzania' },
    on: ['names', 'cotton-fields', 'pl-kilwa', 'pl-mahenge', 'pl-songea'], view: SOUTH, mood: 0.3, src: 'Seel et al. 2014, p. 35; Sunseri 1997',
    beats: [
      { text: { en: 'Men were forced away to work. Women took on their tasks at home, and villages struggled to feed themselves.', sw: 'Wanaume walilazimishwa kwenda kufanya kazi mbali. Wanawake walibeba majukumu yao nyumbani, na vijiji vilihangaika kujilisha.' } },
      { text: { en: 'New wildlife laws protected wild pigs, which ruined crops. Then, in 1905, drought came.', sw: 'Sheria mpya za wanyamapori ziliwalinda nguruwe pori, walioharibu mazao. Kisha, mwaka 1905, ukame ukaingia.' }, on: ['drought'] },
    ],
  },
  {
    id: 'kinjikitile', name: { en: 'Kinjikitile', sw: 'Kinjikitile' }, date: { en: '1904', sw: '1904' }, place: { en: 'Ngarambe, Matumbi Hills', sw: 'Ngarambe, Milima ya Matumbi' },
    on: ['names', 'pl-matumbi', 'pl-kilwa', 'pl-dar'], view: ['matumbi', 'kilwa', [38.3, -8.0]], mood: 0.3, src: 'Hoehler-Fatton 1996, p. 73; Jestice 2004, p. 480; Mwakikagile 2000, p. 70; Pakenham 1992, pp. 616–621',
    beats: [
      { text: { en: 'In 1904 a spirit medium, Kinjikitile Ngwale, disappeared from his home at Ngarambe. He came back saying a spirit called Hongo had possessed him.', sw: 'Mwaka 1904 mtabiri wa mizimu, Kinjikitile Ngwale, alitoweka nyumbani kwake Ngarambe. Aliporudi alisema roho iitwayo Hongo ilikuwa imempagaa.' }, on: ['kinji'] },
      { text: { en: 'He told people to put aside their differences and unite against the Germans.', sw: 'Aliwataka watu waweke kando tofauti zao na waungane dhidi ya Wajerumani.' }, on: ['kinji', 'gather'] },
      { text: { en: 'He gave out maji: water mixed with castor oil and millet. He said it would turn German bullets into water. Mix the maji.', sw: 'Aligawa maji: maji yaliyochanganywa na mafuta ya nyonyo na mtama. Alisema yangegeuza risasi za Wajerumani kuwa maji. Changanya maji.' }, on: ['kinji', 'gather'], interact: 'maji' },
    ],
  },
  {
    id: 'uprising', name: { en: 'The uprising', sw: 'Uasi unaanza' }, date: { en: 'July 1905', sw: 'Julai 1905' }, place: { en: 'Matumbi Hills', sw: 'Milima ya Matumbi' },
    on: ['names', 'pl-matumbi', 'pl-kilwa'], view: ['matumbi', [38.6, -8.25], [39.25, -8.7]], mood: 0.6, src: 'bpb 2020; Pakenham 1992, pp. 616–621; Mwakikagile 2000, p. 70; Roupp 1997, p. 229',
    note: { en: 'Sources date the start of the war between 20 and 31 July 1905.', sw: 'Vyanzo vinataja mwanzo wa vita kati ya tarehe 20 na 31 Julai 1905.' },
    beats: [
      { text: { en: 'July 1905. In the Matumbi Hills, people pulled up cotton grown by forced labour. Uproot the cotton.', sw: 'Julai 1905. Katika Milima ya Matumbi, watu waling’oa pamba iliyolimwa kwa kazi ya kulazimishwa. Ng’oa pamba.' }, on: ['cotton-pull'], interact: 'uproot' },
      { text: { en: 'Fighters wore millet stalks around their heads. Most carried spears and bows.', sw: 'Wapiganaji walivaa mabua ya mtama vichwani. Wengi walibeba mikuki na pinde.' }, on: ['warriors'], fx: 'rise' },
      { text: { en: 'The Germans arrested Kinjikitile and hanged him for treason. But the maji had already spread.', sw: 'Wajerumani walimkamata Kinjikitile na kumnyonga kwa uhaini. Lakini maji yalikuwa yameshaenea.' }, date: { en: '4 August 1905', sw: '4 Agosti 1905' }, on: ['warriors', 'ripple'] },
    ],
  },
  {
    id: 'spread', name: { en: 'The war spreads', sw: 'Vita vyaenea' }, date: { en: 'August 1905', sw: 'Agosti 1905' }, place: { en: 'Southern Tanzania', sw: 'Kusini mwa Tanzania' },
    on: ['names', 'pl-matumbi', 'pl-liwale', 'pl-ifakara', 'pl-mahenge', 'pl-songea', 'pl-kilwa'], view: ['matumbi', 'ifakara', 'songea', 'liwale', 'kilwa'], mood: 0.75, src: 'Pakenham 1992, pp. 616–621',
    beats: [
      { text: { en: 'Through August the war spread across the south. The Ngindo, the Yao and many other peoples joined.', sw: 'Katika Agosti vita vilienea kote kusini. Wangindo, Wayao na watu wengine wengi walijiunga.' }, on: ['spread'], fx: 'rise' },
      { text: { en: 'Fighters destroyed the German post at Ifakara, opening the road to the fort at Mahenge.', sw: 'Wapiganaji waliharibu kituo cha Wajerumani Ifakara, na kufungua njia kuelekea ngome ya Mahenge.' }, date: { en: '16 August 1905', sw: '16 Agosti 1905' }, on: ['spread', 'ifakara-burn'], fx: 'booms' },
    ],
  },
  {
    id: 'mahenge', name: { en: 'Mahenge', sw: 'Mahenge' }, date: { en: 'August 1905', sw: 'Agosti 1905' }, place: { en: 'Mahenge', sw: 'Mahenge' },
    on: ['names', 'pl-mahenge', 'pl-ifakara', 'mahenge-fort'], view: ['mahenge', 'ifakara', [37.1, -8.7], [36.5, -8.9]], mood: 0.9, src: 'Pakenham 1992, pp. 616–621',
    beats: [
      { text: { en: 'Thousands of fighters marched on the German fort at Mahenge. Inside were about 60 African soldiers, a few hundred allies and two machine guns.', sw: 'Maelfu ya wapiganaji waliishambulia ngome ya Wajerumani Mahenge. Ndani kulikuwa na askari Waafrika wapatao 60, washirika mia kadhaa na bunduki mbili za rashasha.' }, on: ['mahenge-attack'] },
      { text: { en: 'The machine guns opened fire from 1,000 metres. The maji did not stop the bullets.', sw: 'Bunduki za rashasha zilifyatua kutoka umbali wa mita 1,000. Maji hayakuzuia risasi.' }, on: ['mahenge-attack', 'mg-fire'], fx: 'gun' },
      { text: { en: 'A second column of 1,200 came from the east. Some got within three paces of the guns before they fell.', sw: 'Kikosi cha pili cha watu 1,200 kilikuja kutoka mashariki. Baadhi walifika hatua tatu kutoka kwenye bunduki kabla ya kuanguka.' }, on: ['mahenge-east', 'mg-fire'], fx: 'gun' },
    ],
  },
  {
    id: 'ngoni', name: { en: 'The Ngoni join', sw: 'Wangoni wajiunga' }, date: { en: 'October 1905', sw: 'Oktoba 1905' }, place: { en: 'Songea', sw: 'Songea' },
    on: ['names', 'pl-songea', 'pl-mahenge'], view: ['songea', 'mahenge'], mood: 0.8, src: 'Pakenham 1992, pp. 616–621',
    beats: [
      { text: { en: 'In the south-west, 5,000 Ngoni fighters near Songea joined the war.', sw: 'Kusini-magharibi, wapiganaji 5,000 wa Kingoni karibu na Songea walijiunga na vita.' }, on: ['ngoni'], fx: 'rise' },
      { text: { en: 'German troops with machine guns marched from Mahenge and attacked their camp. The Ngoni fell back.', sw: 'Askari wa Kijerumani wenye bunduki za rashasha walitoka Mahenge na kushambulia kambi yao. Wangoni walirudi nyuma.' }, date: { en: '21 October 1905', sw: '21 Oktoba 1905' }, on: ['ngoni', 'ngoni-attack'], fx: 'gun' },
    ],
  },
  {
    id: 'reinforce', name: { en: 'Help from Germany', sw: 'Msaada kutoka Ujerumani' }, date: { en: 'Late 1905', sw: 'Mwishoni mwa 1905' }, place: { en: 'Germany to Dar es Salaam', sw: 'Ujerumani hadi Dar es Salaam' },
    on: ['names', 'c-DEU', 'gea', 'pl-dar'], view: [[2, 56], [44, -12]], mood: 0.6, src: 'Pakenham 1992, pp. 616–621',
    beats: [
      { text: { en: 'Governor von Götzen asked Berlin for help. The Kaiser sent two warships with marines.', sw: 'Gavana von Götzen aliomba msaada Berlin. Mfalme (Kaiser) alituma meli mbili za kivita zenye wanajeshi wa majini.' }, on: ['ships'], fx: 'rise' },
      { text: { en: 'In October, 1,000 soldiers arrived from Germany. Götzen went on the attack.', sw: 'Mwezi Oktoba, askari 1,000 waliwasili kutoka Ujerumani. Götzen akaanza mashambulizi.' }, on: ['ships', 'troops-de'], view: ['dar', 'kilwa', 'mahenge', 'morogoro'] },
    ],
  },
  {
    id: 'scorch', name: { en: 'Scorched earth', sw: 'Ardhi iliyoteketezwa' }, date: { en: '1906', sw: '1906' }, place: { en: 'Southern Tanzania', sw: 'Kusini mwa Tanzania' },
    on: ['names', 'pl-dar', 'pl-kilwa', 'pl-mahenge', 'pl-songea', 'pl-lindi'], view: SOUTH, mood: 0.85, src: 'Pakenham 1992, pp. 616–622; Wikipedia 2026a',
    beats: [
      { text: { en: 'Three German columns marched into the south. They burned villages, crops and food stores.', sw: 'Vikosi vitatu vya Kijerumani viliingia kusini. Vilichoma vijiji, mazao na ghala za chakula.' }, on: ['columns', 'fires'], fx: 'booms' },
      { text: { en: 'A German officer, Captain Wangenheim, wrote: “Only hunger and want can bring about a final submission.”', sw: 'Afisa wa Kijerumani, Kapteni Wangenheim, aliandika kwamba ni njaa na ufukara tu ndivyo vingeleta kujisalimisha kwa mwisho.' }, on: ['columns', 'fires', 'dim'] },
      { text: { en: 'Move through time to see what this did.', sw: 'Songa mbele kwa wakati uone matokeo yake.' }, on: ['villages'], interact: 'scorch' },
      { text: { en: 'Captured fighters were hanged.', sw: 'Wapiganaji waliokamatwa walinyongwa.' }, date: { en: 'February 1906', sw: 'Februari 1906' }, on: ['villages-burnt', 'dim'] },
    ],
  },
  {
    id: 'cost', name: { en: 'The cost', sw: 'Gharama' }, date: { en: 'August 1907', sw: 'Agosti 1907' }, place: { en: 'Southern Tanzania', sw: 'Kusini mwa Tanzania' },
    on: ['names', 'villages-burnt'], view: SOUTH, mood: 0.4, src: 'Koponen 1995, p. 172; Iliffe 1967, p. 495; Schaller 2010, p. 310; Bachmann & Kemp 2021, p. 243; Wikipedia 2026a',
    note: { en: 'Estimates of African deaths vary widely between sources.', sw: 'Makadirio ya vifo vya Waafrika yanatofautiana sana kati ya vyanzo.' },
    beats: [
      { text: { en: 'By August 1907 the last fighting was over.', sw: 'Kufikia Agosti 1907 mapigano ya mwisho yalikuwa yamekwisha.' } },
      { text: { en: 'On the German side, 15 Germans died, with 73 African soldiers and 316 auxiliaries.', sw: 'Upande wa Wajerumani, walikufa Wajerumani 15, pamoja na askari Waafrika 73 na wasaidizi 316.' }, on: ['tally-de'] },
      { text: { en: 'On the African side, between 75,000 and 300,000 people died, most of them from hunger.', sw: 'Upande wa Waafrika, watu kati ya 75,000 na 300,000 walikufa, wengi wao kwa njaa.' }, on: ['hunger'] },
      { text: { en: 'Some scholars describe Germany’s actions as genocide.', sw: 'Baadhi ya wasomi wanaeleza vitendo vya Ujerumani kuwa mauaji ya kimbari.' }, on: ['hunger', 'dim'] },
    ],
  },
  {
    id: 'memory', name: { en: 'Remembering Maji Maji', sw: 'Kukumbuka Maji Maji' }, date: { en: 'After the war', sw: 'Baada ya vita' }, place: { en: 'Tanzania', sw: 'Tanzania' },
    on: ['names', 'pl-songea', 'pl-dar'], view: SOUTH, mood: 0.2, src: 'Gunther 1955, p. 411; Wikipedia 2026a; Mwakikagile 2000, p. 70; Rushohora & Kurmann 2018',
    beats: [
      { text: { en: 'In 1953, a visiting journalist wrote that the south had still not recovered.', sw: 'Mwaka 1953, mwandishi wa habari aliyetembelea aliandika kwamba kusini ilikuwa bado haijapona.' }, date: { en: '1953', sw: '1953' } },
      { text: { en: 'After independence, many Tanzanians saw Maji Maji as the first time many peoples united against foreign rule.', sw: 'Baada ya uhuru, Watanzania wengi waliyaona Maji Maji kama mara ya kwanza watu wa makabila mengi kuungana dhidi ya utawala wa kigeni.' }, date: { en: 'After 1961', sw: 'Baada ya 1961' }, on: ['gea-tz'] },
      { text: { en: 'Today the Majimaji Memorial Museum in Songea remembers those who fought.', sw: 'Leo, Makumbusho ya Kumbukumbu ya Majimaji mjini Songea yanawakumbuka waliopigana.' }, date: { en: 'Today', sw: 'Leo' }, on: ['museum'], view: ['songea', 'mahenge', 'lindi'], fx: 'chime' },
    ],
  },
  {
    id: 'question', name: { en: 'Your turn', sw: 'Zamu yako' }, date: { en: 'Think about it', sw: 'Fikiria' }, place: { en: '', sw: '' },
    on: ['names', 'dim'], view: SOUTH, mood: 0.1, src: 'Iliffe 1967, p. 495; Redmond 1975; Iliffe 1969, p. 23; Sunseri 2000, p. 569',
    beats: [{ text: question.q, interact: 'question' }],
  },
];
