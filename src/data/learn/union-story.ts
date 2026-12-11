/**
 * The Union of Tanganyika and Zanzibar as a short interactive story (/learn/union-of-tanganyika-and-zanzibar).
 * One or two short sentences per screen, in English and Kiswahili. `src` keys match the bibliography in src/data/learn/union.ts.
 * Quotations are from the English text of the Articles of Union (Tanganyika 1964). The Kiswahili lines give their meaning.
 * The Kiswahili is a first draft and should be checked by a native speaker.
 * The killings of January 1964 are stated plainly and without graphic detail; the death toll is given as the disputed range.
 */
type T = { en: string; sw: string };
export type Beat = { text: T; date?: T; on?: string[]; view?: (string | [number, number])[] | 'full'; fx?: 'boom' | 'booms' | 'chime' | 'rise' | 'static' | 'gun'; interact?: 'votes' | 'toll' | 'matters' | 'name' | 'flag' | 'question' };
export type Scene = { id: string; name: T; date: T; place: T; on: string[]; view: (string | [number, number])[] | 'full'; mood: number; src: string; note?: T; beats: Beat[] };

const OCEAN: [number, number][] = [[27, -12], [60, 25]];
const TZ: [number, number][] = [[29.4, -1.0], [40.6, -11.7]];
const EA: [number, number][] = [[29.5, 2.0], [41.5, -8.0]];
const COAST: [number, number][] = [[38.3, -7.1], [40.2, -4.8]];
const UNG: [number, number][] = [[38.95, -6.6], [39.75, -5.6]];

export const ui = {
  title: { en: 'The Union', sw: 'Muungano' },
  sub: { en: 'Tanganyika and Zanzibar · April 1964', sw: 'Tanganyika na Zanzibar · Aprili 1964' },
  tagline: { en: 'How a revolution, the Cold War and two leaders made one country out of two. About 7 minutes, with sound.', sw: 'Jinsi mapinduzi, Vita Baridi na viongozi wawili walivyounda nchi moja kutoka mbili. Takriban dakika 7, pamoja na sauti.' },
  quoteNote: { en: 'Quotations are from the English text of the Articles of Union.', sw: 'Nukuu ni kutoka maandishi ya Kiingereza ya Hati ya Muungano; Kiswahili kinatoa maana yake.' },
  // votes and seats, 1963
  votesQ: { en: 'Zanzibar’s election, July 1963. Tap to compare.', sw: 'Uchaguzi wa Zanzibar, Julai 1963. Gusa kulinganisha.' },
  votes: { en: 'Afro-Shirazi Party: share of the vote', sw: 'Afro-Shirazi Party: sehemu ya kura' },
  seats: { en: 'Afro-Shirazi Party: share of the seats', sw: 'Afro-Shirazi Party: sehemu ya viti' },
  votesV: { en: '54%', sw: '54%' },
  seatsV: { en: '13 of 31 (42%)', sw: '13 kati ya 31 (42%)' },
  votesDone: { en: 'More votes, fewer seats. The constituency boundaries favoured the ruling ZNP.', sw: 'Kura nyingi zaidi, viti vichache. Mipaka ya majimbo iliipendelea ZNP iliyokuwa madarakani.' },
  // death toll: what different sources say
  tollQ: { en: 'How many died? Tap each source.', sw: 'Walikufa wangapi? Gusa kila chanzo.' },
  toll: [
    { k: { en: 'Western newspapers, 1964', sw: 'Magazeti ya Magharibi, 1964' }, v: { en: '2,000–4,000', sw: '2,000–4,000' } },
    { k: { en: 'Okello, on the radio', sw: 'Okello, redioni' }, v: { en: '“Tens of thousands”', sw: '“Makumi ya maelfu”' } },
    { k: { en: 'Later estimates', sw: 'Makadirio ya baadaye' }, v: { en: 'From hundreds to 20,000', sw: 'Kuanzia mamia hadi 20,000' } },
  ],
  tollDone: { en: 'The sources disagree. Historians warn that Okello’s boasts and some press reports may have inflated the numbers.', sw: 'Vyanzo havikubaliani. Wanahistoria wanaonya kwamba majigambo ya Okello na baadhi ya habari za magazeti huenda zilikuza idadi.' },
  // the eleven Union matters
  mattersQ: { en: 'Article (iv): the 11 Union matters. Tap each to hand it to the Union.', sw: 'Ibara (iv): mambo 11 ya Muungano. Gusa kila moja kulikabidhi kwa Muungano.' },
  matters: [
    { en: 'Constitution', sw: 'Katiba' },
    { en: 'Foreign affairs', sw: 'Mambo ya nje' },
    { en: 'Defence', sw: 'Ulinzi' },
    { en: 'Police', sw: 'Polisi' },
    { en: 'Emergency powers', sw: 'Mamlaka ya dharura' },
    { en: 'Citizenship', sw: 'Uraia' },
    { en: 'Immigration', sw: 'Uhamiaji' },
    { en: 'Foreign trade and loans', sw: 'Biashara na mikopo ya nje' },
    { en: 'Union civil service', sw: 'Utumishi wa Muungano' },
    { en: 'Income tax, customs', sw: 'Kodi ya mapato, ushuru' },
    { en: 'Harbours, aviation, posts', sw: 'Bandari, usafiri wa anga, posta' },
  ],
  mattersDone: { en: 'Everything else in Zanzibar stayed with Zanzibar’s own government.', sw: 'Mambo mengine yote ya Zanzibar yalibaki kwa serikali ya Zanzibar yenyewe.' },
  // the name
  nameQ: { en: 'Build the name. Tap each piece.', sw: 'Unda jina. Gusa kila kipande.' },
  name: [
    { k: 'TAN', v: { en: 'from Tanganyika', sw: 'kutoka Tanganyika' } },
    { k: 'ZAN', v: { en: 'from Zanzibar', sw: 'kutoka Zanzibar' } },
    { k: 'I', v: { en: 'for Iqbal', sw: 'kwa Iqbal' } },
    { k: 'A', v: { en: 'for Ahmadiyya, his faith', sw: 'kwa Ahmadiyya, imani yake' } },
  ],
  nameDone: { en: 'The ministry’s letter listed 16 winners. Iqbal Dar was the one handed the prize: 200 shillings and a medal.', sw: 'Barua ya wizara iliorodhesha washindi 16. Iqbal Dar ndiye aliyekabidhiwa zawadi: shilingi 200 na medali.' },
  // the flag
  flagQ: { en: 'Build the flag. Tap each colour.', sw: 'Unda bendera. Gusa kila rangi.' },
  flag: [
    { k: 'green', c: { en: 'Green: the land', sw: 'Kijani: ardhi' }, from: { en: 'Tanganyika', sw: 'Tanganyika' } },
    { k: 'blue', c: { en: 'Blue: the ocean', sw: 'Bluu: bahari' }, from: { en: 'Zanzibar', sw: 'Zanzibar' } },
    { k: 'black', c: { en: 'Black: the people', sw: 'Nyeusi: watu' }, from: { en: 'both', sw: 'zote mbili' } },
    { k: 'gold', c: { en: 'Gold: mineral wealth', sw: 'Dhahabu: utajiri wa madini' }, from: { en: 'Tanganyika', sw: 'Tanganyika' } },
  ],
  flagDone: { en: 'Adopted on 30 June 1964. The diagonal was chosen “for distinctiveness”.', sw: 'Ilipitishwa tarehe 30 Juni 1964. Mstari wa mshazari ulichaguliwa ili iwe ya kipekee.' },
  flagOld: { tz: { en: 'Tanganyika', sw: 'Tanganyika' }, zn: { en: 'Zanzibar', sw: 'Zanzibar' } },
};

export const question = {
  q: { en: 'Why did Tanganyika and Zanzibar unite?', sw: 'Kwa nini Tanganyika na Zanzibar ziliungana?' },
  options: [
    { en: 'African unity: “ties of kinship” between the two peoples.', sw: 'Umoja wa Afrika: undugu kati ya watu wa pande mbili.', src: 'Tanganyika 1964, Schedule' },
    { en: 'The Cold War: to take Zanzibar out of the superpowers’ rivalry.', sw: 'Vita Baridi: kuiondoa Zanzibar katika ushindani wa mataifa makubwa.', src: 'Petterson 2004, p. 207; Speller 2007, p. 19' },
    { en: 'Zanzibar’s politics: to help Karume against his radical rivals.', sw: 'Siasa za Zanzibar: kumsaidia Karume dhidi ya wapinzani wake wenye msimamo mkali.', src: 'Speller 2007, pp. 15, 19' },
  ],
  answer: { en: 'Historians weigh all three, and Tanzanians still debate the Union’s terms today. Which reason do you find strongest, and why?', sw: 'Wanahistoria wanapima yote matatu, na Watanzania bado wanajadili masharti ya Muungano hadi leo. Wewe unaona sababu ipi ina nguvu zaidi, na kwa nini?' },
};

export const scenes: Scene[] = [
  {
    id: 'islands', name: { en: 'Two shores', sw: 'Pwani mbili' }, date: { en: 'Before 1964', sw: 'Kabla ya 1964' }, place: { en: 'Indian Ocean', sw: 'Bahari ya Hindi' },
    on: ['names'], view: COAST, mood: 0.1, src: 'Hernon 2003, p. 397; Ingrams 1967, pp. 172–173; Shillington 2005, p. 1710',
    beats: [
      { text: { en: 'Off the coast of East Africa lie the islands of Zanzibar: Unguja and Pemba.', sw: 'Mbele ya pwani ya Afrika Mashariki kuna visiwa vya Zanzibar: Unguja na Pemba.' }, on: ['znz', 'pl-zanzibar', 'pl-pemba'], view: COAST },
      { text: { en: 'From 1698 the islands were ruled from Oman, in Arabia. Later Zanzibar had Arab sultans of its own.', sw: 'Kuanzia mwaka 1698 visiwa vilitawaliwa kutoka Oman, Uarabuni. Baadaye Zanzibar ilikuwa na masultani wake Waarabu.' }, date: { en: '1698', sw: '1698' }, on: ['znz', 'pl-zanzibar', 'pl-muscat', 'oman', 'oman-arc'], view: OCEAN },
      { text: { en: 'In 1890 Britain made Zanzibar a protectorate. The Sultan stayed on his throne.', sw: 'Mwaka 1890 Uingereza iliifanya Zanzibar kuwa nchi lindwa. Sultani alibaki kwenye kiti chake cha enzi.' }, date: { en: '1890', sw: '1890' }, on: ['znz', 'pl-zanzibar', 'sultan', 'uk'], view: UNG },
    ],
  },
  {
    id: 'divided', name: { en: 'A divided island', sw: 'Kisiwa kilichogawanyika' }, date: { en: '1963', sw: '1963' }, place: { en: 'Zanzibar', sw: 'Zanzibar' },
    on: ['names', 'znz', 'pl-zanzibar'], view: UNG, mood: 0.35, src: 'Speller 2007, pp. 4–6; Parsons 2003, p. 106; Petterson 2004, p. 12; Shillington 2005, p. 1716; Sheriff & Ferguson 1991, p. 239',
    beats: [
      { text: { en: 'About 230,000 Africans, 50,000 Arabs and 20,000 South Asians lived in Zanzibar. Arabs owned most of the land.', sw: 'Takriban Waafrika 230,000, Waarabu 50,000 na Waasia wa Kusini 20,000 waliishi Zanzibar. Waarabu walimiliki sehemu kubwa ya ardhi.' }, on: ['pop'] },
      { text: { en: 'Slavery was abolished only in 1897. Its memory still divided the island.', sw: 'Utumwa ulikomeshwa mwaka 1897 tu. Kumbukumbu yake bado iliigawa jamii ya kisiwa.' }, date: { en: '1897', sw: '1897' }, on: ['pop', 'dim'] },
      { text: { en: 'Parties split along these lines: the Afro-Shirazi Party (ASP) for Africans, the Zanzibar Nationalist Party (ZNP) for Arabs.', sw: 'Vyama viligawanyika hivyo hivyo: Afro-Shirazi Party (ASP) kwa Waafrika, Zanzibar Nationalist Party (ZNP) kwa Waarabu.' }, on: ['parties'] },
      { text: { en: 'Then came the last election before independence.', sw: 'Kisha ukaja uchaguzi wa mwisho kabla ya uhuru.' }, date: { en: 'July 1963', sw: 'Julai 1963' }, on: ['ballot'], interact: 'votes' },
      { text: { en: 'On 10 December 1963 Zanzibar became independent under the Sultan, with a ZNP-led government. African police officers from the mainland were dismissed.', sw: 'Tarehe 10 Desemba 1963 Zanzibar ilipata uhuru chini ya Sultani, ikiwa na serikali iliyoongozwa na ZNP. Maafisa wa polisi Waafrika kutoka bara walifukuzwa kazi.' }, date: { en: '10 December 1963', sw: '10 Desemba 1963' }, on: ['sultan', 'police-out', 'pl-dar'], view: COAST },
    ],
  },
  {
    id: 'mainland', name: { en: 'Across the water', sw: 'Ng’ambo ya bahari' }, date: { en: '1961', sw: '1961' }, place: { en: 'Tanganyika', sw: 'Tanganyika' },
    on: ['names', 'names-old', 'tgk', 'znz', 'pl-dar'], view: TZ, mood: 0.15, src: 'SAHO',
    beats: [
      { text: { en: 'Across the water, Tanganyika had been independent since 9 December 1961, led by Julius Nyerere.', sw: 'Ng’ambo ya bahari, Tanganyika ilikuwa huru tangu tarehe 9 Desemba 1961, ikiongozwa na Julius Nyerere.' }, on: ['uhuru'], fx: 'chime' },
    ],
  },
  {
    id: 'revolution', name: { en: 'Revolution', sw: 'Mapinduzi' }, date: { en: '12 January 1964', sw: '12 Januari 1964' }, place: { en: 'Unguja', sw: 'Unguja' },
    on: ['names', 'names-old', 'znz', 'pl-zanzibar'], view: UNG, mood: 0.9, src: 'Parsons 2003, p. 107; Speller 2007, pp. 6–7; Petterson 2004, pp. 25–26, 49; Conley 1964a',
    beats: [
      { text: { en: 'Around 3 a.m., 600 to 800 men armed mostly with spears, knives and machetes attacked Unguja’s police stations.', sw: 'Karibu saa tisa usiku, wanaume 600 hadi 800 wenye mikuki, visu na mapanga zaidi walishambulia vituo vya polisi vya Unguja.' }, date: { en: '12 January 1964, 3 a.m.', sw: '12 Januari 1964, saa 9 usiku' }, on: ['attack', 'dim'], fx: 'gun' },
      { text: { en: 'Their leader was John Okello, a Ugandan-born labourer who called himself “Field Marshal”.', sw: 'Kiongozi wao alikuwa John Okello, mfanyakazi aliyezaliwa Uganda aliyejiita “Field Marshal”.' }, on: ['okello', 'pl-kampala'], view: EA },
      { text: { en: 'They seized the guns and the radio station. The Sultan and his ministers fled on the royal yacht.', sw: 'Walikamata bunduki na kituo cha redio. Sultani na mawaziri wake walikimbia kwa meli ya kifalme.' }, on: ['attack', 'radio', 'yacht'], view: UNG, fx: 'static' },
      { text: { en: 'The ASP leader, Abeid Karume, had been on the mainland. He returned as President of the new People’s Republic of Zanzibar.', sw: 'Kiongozi wa ASP, Abeid Karume, alikuwa bara. Alirudi akiwa Rais wa Jamhuri mpya ya Watu wa Zanzibar.' }, on: ['karume', 'karume-arc', 'pl-dar'], view: COAST, fx: 'rise' },
    ],
  },
  {
    id: 'killings', name: { en: 'The killings', sw: 'Mauaji' }, date: { en: 'January 1964', sw: 'Januari 1964' }, place: { en: 'Unguja', sw: 'Unguja' },
    on: ['names', 'znz', 'pl-zanzibar', 'dim'], view: UNG, mood: 0.7, src: 'Parsons 2003, p. 107; Conley 1964c; LA Times 1964; Sheriff & Ferguson 1991, p. 241; Plekhanov 2004, p. 91',
    note: { en: 'Death tolls for January 1964 are disputed. We give the range the sources give.', sw: 'Idadi ya waliokufa Januari 1964 inabishaniwa. Tunatoa kiwango kinachotolewa na vyanzo.' },
    beats: [
      { text: { en: 'In the days that followed, gangs killed and robbed Arab and South Asian civilians across Unguja. Women were raped. The violence did not spread to Pemba.', sw: 'Katika siku zilizofuata, magenge yaliwaua na kuwapora raia Waarabu na Waasia wa Kusini kote Unguja. Wanawake walibakwa. Ghasia hazikuenea Pemba.' }, on: ['candles'] },
      { text: { en: 'How many people died?', sw: 'Ni watu wangapi walikufa?' }, on: ['candles'], interact: 'toll' },
      { text: { en: 'Thousands fled. Many Arabs went to Oman.', sw: 'Maelfu walikimbia. Waarabu wengi walikwenda Oman.' }, on: ['flee', 'pl-muscat'], view: OCEAN },
    ],
  },
  {
    id: 'shock', name: { en: 'Shock waves', sw: 'Mitikisiko' }, date: { en: 'January–March 1964', sw: 'Januari–Machi 1964' }, place: { en: 'East Africa', sw: 'Afrika Mashariki' },
    on: ['names', 'names-old', 'tgk', 'znz', 'pl-dar', 'pl-zanzibar'], view: EA, mood: 0.6, src: 'Parsons 2003, pp. 107, 109–110; Speller 2007, pp. 10, 17; Conley 1964d',
    beats: [
      { text: { en: 'Tanganyika sent 100 police officers to Zanzibar to help keep order.', sw: 'Tanganyika ilituma maafisa wa polisi 100 Zanzibar kusaidia kulinda amani.' }, on: ['police-in'], view: COAST },
      { text: { en: 'On 20 January Tanganyika’s own army mutinied over pay and British officers. British troops restored order.', sw: 'Tarehe 20 Januari jeshi la Tanganyika lenyewe liliasi kuhusu mishahara na maafisa Waingereza. Wanajeshi wa Uingereza walirejesha utulivu.' }, date: { en: '20 January 1964', sw: '20 Januari 1964' }, on: ['mutiny', 'brit-troops'], view: COAST, fx: 'booms' },
      { text: { en: 'In Zanzibar, Karume sidelined Okello. In March he was stripped of his rank and barred from the islands.', sw: 'Zanzibar, Karume alimweka kando Okello. Mwezi Machi alinyang’anywa cheo chake na kuzuiwa kurudi visiwani.' }, date: { en: '11 March 1964', sw: '11 Machi 1964' }, on: ['karume', 'okello-out'], view: COAST },
    ],
  },
  {
    id: 'coldwar', name: { en: 'The Cold War arrives', sw: 'Vita Baridi vyafika' }, date: { en: 'February–April 1964', sw: 'Februari–Aprili 1964' }, place: { en: 'Zanzibar', sw: 'Zanzibar' },
    on: ['names', 'names-old', 'znz', 'pl-zanzibar'], view: OCEAN, mood: 0.55, src: 'Sheriff & Ferguson 1991, p. 242; Speller 2007, pp. 13, 17–18; Conley 1964c; Petterson 2004, p. 207',
    beats: [
      { text: { en: 'Zanzibar was the first African country to recognise East Germany. Advisers came from the Soviet Union, East Germany and China.', sw: 'Zanzibar ilikuwa nchi ya kwanza ya Afrika kuitambua Ujerumani Mashariki. Washauri walikuja kutoka Umoja wa Kisovieti, Ujerumani Mashariki na China.' }, on: ['east'] },
      { text: { en: 'A New York Times report warned Zanzibar was “on the verge of becoming the Cuba of Africa”. Britain drew up plans to invade, which it never used.', sw: 'Ripoti ya gazeti la New York Times ilionya kwamba Zanzibar ilikuwa karibu kuwa “Cuba ya Afrika”. Uingereza iliandaa mipango ya kuivamia, ambayo haikuitumia.' }, on: ['east', 'warships', 'press'], view: [[34, -10], [48, 0]], fx: 'static' },
      { text: { en: 'Karume and Nyerere both feared the islands were becoming a Cold War battleground.', sw: 'Karume na Nyerere wote waliogopa kwamba visiwa vilikuwa vinageuka uwanja wa Vita Baridi.' }, on: ['east', 'warships', 'tgk', 'pl-dar'], view: COAST },
    ],
  },
  {
    id: 'union', name: { en: 'The Union', sw: 'Muungano' }, date: { en: '22–26 April 1964', sw: '22–26 Aprili 1964' }, place: { en: 'Zanzibar and Dar es Salaam', sw: 'Zanzibar na Dar es Salaam' },
    on: ['names', 'names-old', 'tgk', 'znz', 'pl-dar', 'pl-zanzibar'], view: COAST, mood: 0.2, src: 'Tanganyika 1964, Schedule',
    beats: [
      { text: { en: 'On 22 April 1964, in Zanzibar, Nyerere and Karume signed the Articles of Union.', sw: 'Tarehe 22 Aprili 1964, Zanzibar, Nyerere na Karume walitia saini Hati ya Muungano.' }, date: { en: '22 April 1964', sw: '22 Aprili 1964' }, on: ['sign'], fx: 'chime' },
      { text: { en: 'They spoke of “ties of kinship and amity” and of “the unity of African peoples”.', sw: 'Walizungumzia undugu na urafiki kati ya watu wao, na umoja wa watu wa Afrika.' }, on: ['sign'] },
      { text: { en: 'What would the Union run?', sw: 'Muungano ungeshughulikia nini?' }, on: ['sign'], interact: 'matters' },
      { text: { en: 'Tanganyika’s Parliament passed the Union Act on 25 April. The next day, 26 April, the United Republic of Tanganyika and Zanzibar was born.', sw: 'Bunge la Tanganyika lilipitisha Sheria ya Muungano tarehe 25 Aprili. Siku iliyofuata, 26 Aprili, Jamhuri ya Muungano wa Tanganyika na Zanzibar ilizaliwa.' }, date: { en: '26 April 1964', sw: '26 Aprili 1964' }, on: ['parliament', 'union-arc', 'tz'], fx: 'rise' },
      { text: { en: 'Nyerere became President. Karume became Vice-President and stayed President of Zanzibar, which kept its own government for everything else.', sw: 'Nyerere akawa Rais. Karume akawa Makamu wa Rais na akabaki Rais wa Zanzibar, ambayo ilibaki na serikali yake kwa mambo mengine yote.' }, on: ['union-arc', 'tz', 'two-gov'] },
    ],
  },
  {
    id: 'name', name: { en: 'A new name', sw: 'Jina jipya' }, date: { en: 'October 1964', sw: 'Oktoba 1964' }, place: { en: 'Tanzania', sw: 'Tanzania' },
    on: ['names', 'tz', 'pl-dar', 'pl-zanzibar'], view: TZ, mood: 0.1, src: 'BBC Swahili 2025; SAHO',
    note: { en: 'Sources give 28 or 29 October 1964 for the new name.', sw: 'Vyanzo vinataja tarehe 28 au 29 Oktoba 1964 kwa jina jipya.' },
    beats: [
      { text: { en: 'The new country’s long name needed a short one. A public contest was held, and a student born in Tanga, Mohammed Iqbal Dar, sent in his idea.', sw: 'Jina refu la nchi mpya lilihitaji jina fupi. Shindano la wazi lilifanyika, na mwanafunzi aliyezaliwa Tanga, Mohammed Iqbal Dar, alituma wazo lake.' }, on: ['names-old', 'pl-tanga'], interact: 'name' },
      { text: { en: 'In October 1964 the country was renamed the United Republic of Tanzania.', sw: 'Mwezi Oktoba 1964 nchi ilipewa jina jipya: Jamhuri ya Muungano wa Tanzania.' }, on: ['names-new'], fx: 'chime' },
    ],
  },
  {
    id: 'flag', name: { en: 'A new flag', sw: 'Bendera mpya' }, date: { en: '30 June 1964', sw: '30 Juni 1964' }, place: { en: 'Tanzania', sw: 'Tanzania' },
    on: ['tz', 'names-new', 'pl-dar', 'pl-zanzibar'], view: TZ, mood: 0.1, src: 'Kindersley 2009, p. 96; Smith 2013; CIA Factbook',
    beats: [
      { text: { en: 'The two flags became one.', sw: 'Bendera mbili zikawa moja.' }, on: ['dim'], interact: 'flag' },
    ],
  },
  {
    id: 'after', name: { en: 'Two governments', sw: 'Serikali mbili' }, date: { en: '1964–today', sw: '1964–leo' }, place: { en: 'Tanzania', sw: 'Tanzania' },
    on: ['tz', 'names-new', 'pl-dar', 'pl-zanzibar', 'two-gov'], view: COAST, mood: 0.35, src: 'Triplett 1971, pp. 612–614; Said 2009; Tanzania 1977, First Schedule; Wikipedia 2026u',
    beats: [
      { text: { en: 'Karume’s government gave land to Africans and made health care free, but ruled with a hard hand. In 1972 he was assassinated.', sw: 'Serikali ya Karume iliwapa Waafrika ardhi na kufanya matibabu kuwa bure, lakini ilitawala kwa mkono wa chuma. Mwaka 1972 aliuawa.' }, date: { en: '1964–1972', sw: '1964–1972' } },
      { text: { en: 'Over the years the list of Union matters grew from 11 to more than 20, from currency and banks to higher education and oil.', sw: 'Kwa miaka mingi orodha ya mambo ya Muungano iliongezeka kutoka 11 hadi zaidi ya 20, kuanzia sarafu na benki hadi elimu ya juu na mafuta.' }, date: { en: '1964–today', sw: '1964–leo' }, on: ['matters-grow'] },
      { text: { en: 'Many Zanzibaris say this took powers that belonged to Zanzibar. The Union’s terms are still debated.', sw: 'Wazanzibari wengi wanasema hili lilichukua mamlaka yaliyokuwa ya Zanzibar. Masharti ya Muungano bado yanajadiliwa.' }, on: ['matters-grow', 'debate'] },
    ],
  },
  {
    id: 'today', name: { en: 'Remembering', sw: 'Kukumbuka' }, date: { en: 'Today', sw: 'Leo' }, place: { en: 'Tanzania', sw: 'Tanzania' },
    on: ['tz', 'names-new', 'pl-dar', 'pl-zanzibar'], view: COAST, mood: 0.1, src: 'Bank of Tanzania 2024',
    beats: [
      { text: { en: 'Tanzania marks 12 January as Zanzibar Revolution Day, 7 April as Karume Day and 26 April as Union Day.', sw: 'Tanzania huadhimisha 12 Januari kama Siku ya Mapinduzi ya Zanzibar, 7 Aprili kama Siku ya Karume na 26 Aprili kama Siku ya Muungano.' }, on: ['days'], fx: 'chime' },
    ],
  },
  {
    id: 'question', name: { en: 'Your turn', sw: 'Zamu yako' }, date: { en: 'Think about it', sw: 'Fikiria' }, place: { en: '', sw: '' },
    on: ['tz', 'names-new', 'dim'], view: COAST, mood: 0.1, src: 'Tanganyika 1964, Schedule; Petterson 2004, p. 207; Speller 2007, pp. 15, 19',
    beats: [{ text: question.q, interact: 'question' }],
  },
];
