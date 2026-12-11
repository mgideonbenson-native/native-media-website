/**
 * The Arusha Declaration as a short interactive story (/learn/arusha-declaration).
 * One or two short sentences per screen, in English and Kiswahili. `src` keys match the bibliography in src/data/learn/arusha.ts.
 * Quotations are from the Declaration's English text (TANU 1967). The Kiswahili lines give their meaning; they are not the
 * original Kiswahili wording of the Declaration. The Kiswahili is a first draft and should be checked by a native speaker.
 */
type T = { en: string; sw: string };
export type Beat = { text: T; date?: T; on?: string[]; view?: (string | [number, number])[] | 'full'; fx?: 'boom' | 'booms' | 'chime' | 'rise'; interact?: 'money' | 'code' | 'villagize' | 'question' };
export type Scene = { id: string; name: T; date: T; place: T; on: string[]; view: (string | [number, number])[] | 'full'; mood: number; src: string; note?: T; beats: Beat[] };

const AFRICA: [number, number][] = [[-17, 36], [51, -34.5]];
const TZ: [number, number][] = [[29.4, -1.0], [40.6, -11.7]];

export const ui = {
  title: { en: 'The Arusha Declaration', sw: 'Azimio la Arusha' },
  sub: { en: 'Arusha, Tanzania · February 1967', sw: 'Arusha, Tanzania · Februari 1967' },
  tagline: { en: 'One speech, one big idea: that a poor country could build itself through its people. About 6 minutes, with sound.', sw: 'Hotuba moja, wazo moja kubwa: kwamba nchi maskini inaweza kujijenga kupitia watu wake. Takriban dakika 6, pamoja na sauti.' },
  quoteNote: { en: 'Quotations are from the Declaration’s English text.', sw: 'Nukuu ni kutoka maandishi ya Kiingereza ya Azimio; Kiswahili kinatoa maana yake.' },
  // money or people
  moneyQ: { en: 'What should development be built on?', sw: 'Maendeleo yajengwe juu ya nini?' },
  money: { en: 'Money', sw: 'Fedha' },
  people: { en: 'People', sw: 'Watu' },
  moneyA: { en: '“The development of a country is brought about by people, not by money. Money, and the wealth it represents, is the result and not the basis of development.”', sw: 'Azimio linasema maendeleo ya nchi huletwa na watu, si fedha. Fedha, na utajiri unaowakilisha, ni matokeo, si msingi, wa maendeleo.' },
  // leadership code
  codeQ: { en: 'Under the Leadership Code, could a TANU or government leader…', sw: 'Chini ya Maadili ya Uongozi, je, kiongozi wa TANU au wa serikali angeweza…' },
  code: [
    { en: 'own shares in a company?', sw: 'kumiliki hisa katika kampuni?' },
    { en: 'be a director of a private firm?', sw: 'kuwa mkurugenzi wa kampuni binafsi?' },
    { en: 'receive two salaries?', sw: 'kupokea mishahara miwili?' },
    { en: 'own houses to rent to others?', sw: 'kumiliki nyumba za kupangisha?' },
  ],
  no: { en: 'No.', sw: 'Hapana.' },
  codeDone: { en: 'Every leader had to be “either a peasant or a worker”.', sw: 'Kila kiongozi alipaswa kuwa mkulima au mfanyakazi.' },
  // villagization
  vilHint: { en: 'Drag to move through 1973–1976.', sw: 'Buruta kusonga katika miaka 1973–1976.' },
  vilYears: { en: '1973|1974|1975|1976', sw: '1973|1974|1975|1976' },
  vilDone: { en: '13 million people registered in 7,000 villages.', sw: 'Watu milioni 13 waliandikishwa katika vijiji 7,000.' },
  vilNote: { en: 'Illustration: dots are not exact homes or villages.', sw: 'Mchoro: vitone si nyumba wala vijiji halisi.' },
};

export const question = {
  q: { en: 'Did the Arusha Declaration succeed?', sw: 'Je, Azimio la Arusha lilifanikiwa?' },
  options: [
    { en: 'Yes: schools, clinics and literacy grew fast.', sw: 'Ndiyo: shule, zahanati na kujua kusoma viliongezeka haraka.', src: 'Bjerk 2017, pp. 92–93; Legum & Mmari 1995' },
    { en: 'No: farming and the economy suffered.', sw: 'Hapana: kilimo na uchumi viliathirika.', src: 'Bjerk 2017, pp. 91, 106; Plaut 2012' },
    { en: 'It set a standard of honest leadership.', sw: 'Liliweka kiwango cha uongozi wa uadilifu.', src: 'Smith 1973, p. 174; Pratt 1999' },
  ],
  answer: { en: 'Historians weigh all three. Some stress the ethics and the social gains; others the forced moves and the economic cost. What do you think, and why?', sw: 'Wanahistoria wanapima yote matatu. Baadhi wanasisitiza maadili na mafanikio ya kijamii; wengine kuhamishwa kwa lazima na gharama za kiuchumi. Wewe unaonaje, na kwa nini?' },
};

export const scenes: Scene[] = [
  {
    id: 'uhuru', name: { en: 'A new nation', sw: 'Taifa jipya' }, date: { en: '1961', sw: '1961' }, place: { en: 'Tanganyika', sw: 'Tanganyika' },
    on: ['names'], view: TZ, mood: 0.1, src: 'Wikipedia 2026c; Smith 1973, pp. 170–171',
    beats: [
      { text: { en: '9 December 1961. Tanganyika became independent, led by Julius Nyerere and his party, TANU.', sw: 'Tarehe 9 Desemba 1961. Tanganyika ilipata uhuru, ikiongozwa na Julius Nyerere na chama chake, TANU.' }, on: ['tz', 'uhuru'], view: AFRICA, fx: 'chime' },
      { text: { en: 'In 1964 it joined with Zanzibar to form Tanzania.', sw: 'Mwaka 1964 iliungana na Zanzibar kuunda Tanzania.' }, date: { en: '1964', sw: '1964' }, on: ['tz', 'pl-dar', 'pl-zanzibar', 'union'] },
      { text: { en: 'But the country was poor. Nyerere believed it could never be truly independent while it lived on gifts and loans from abroad.', sw: 'Lakini nchi ilikuwa maskini. Nyerere aliamini haiwezi kuwa huru kweli ikiishi kwa misaada na mikopo kutoka nje.' }, date: { en: '1960s', sw: 'Miaka ya 1960' }, on: ['tz', 'aid'] },
    ],
  },
  {
    id: 'tour', name: { en: 'Across the country', sw: 'Kote nchini' }, date: { en: 'December 1966', sw: 'Desemba 1966' }, place: { en: 'Tanzania', sw: 'Tanzania' },
    on: ['names', 'tz'], view: TZ, mood: 0.15, src: 'Lal 2013, p. 96',
    beats: [
      { text: { en: 'In December 1966 Nyerere toured half the country, urging people to unite behind self-reliance and socialism.', sw: 'Mwezi Desemba 1966 Nyerere alizuru nusu ya nchi, akiwahimiza watu kuungana katika kujitegemea na ujamaa.' }, on: ['tour'] },
    ],
  },
  {
    id: 'arusha', name: { en: 'The declaration', sw: 'Azimio' }, date: { en: 'January 1967', sw: 'Januari 1967' }, place: { en: 'Arusha', sw: 'Arusha' },
    on: ['names', 'tz', 'pl-arusha'], view: ['arusha', 'moshi', [35.6, -4.2], [37.6, -2.6]], mood: 0.3, src: 'Smith 1973, p. 170; Lal 2013, p. 96',
    beats: [
      { text: { en: 'In January 1967, TANU’s leaders met in Arusha. Nyerere brought them a new statement of the party’s beliefs.', sw: 'Mwezi Januari 1967, viongozi wa TANU walikutana Arusha. Nyerere aliwaletea tamko jipya la imani za chama.' }, on: ['meeting'] },
      { text: { en: 'On 5 February 1967 it was issued: the Arusha Declaration, Azimio la Arusha.', sw: 'Tarehe 5 Februari 1967 lilitangazwa: Azimio la Arusha.' }, date: { en: '5 February 1967', sw: '5 Februari 1967' }, on: ['meeting', 'scroll', 'arusha-glow'], fx: 'chime' },
    ],
  },
  {
    id: 'creed', name: { en: 'What it said', sw: 'Lilisema nini' }, date: { en: '5 February 1967', sw: '5 Februari 1967' }, place: { en: 'Part One: the creed', sw: 'Sehemu ya Kwanza: imani' },
    on: ['names', 'tz', 'pl-arusha', 'scroll', 'dim'], view: TZ, mood: 0.2, src: 'TANU 1967, Parts One and Two',
    beats: [
      { text: { en: 'It began with the party’s creed: “That all human beings are equal; that every individual has a right to dignity and respect.”', sw: 'Lilianza na imani ya chama: kwamba binadamu wote ni sawa, na kwamba kila mtu ana haki ya kuheshimiwa.' } },
      { text: { en: 'The state should control the main means of production, “so as to prevent the exploitation of one person by another”.', sw: 'Serikali idhibiti njia kuu za uchumi, ili kuzuia unyonyaji wa mtu mmoja na mwingine.' } },
    ],
  },
  {
    id: 'money', name: { en: 'People, not money', sw: 'Watu, si fedha' }, date: { en: '1967', sw: '1967' }, place: { en: 'Part Three: self-reliance', sw: 'Sehemu ya Tatu: kujitegemea' },
    on: ['names', 'tz'], view: TZ, mood: 0.2, src: 'TANU 1967, Part Three',
    beats: [
      { text: { en: 'The Declaration asked a simple question. Choose your answer.', sw: 'Azimio liliuliza swali rahisi. Chagua jibu lako.' }, on: ['coins', 'farmers'], interact: 'money' },
      { text: { en: 'Its four foundations of development: people, land, good policies and good leadership. And above all, hard work.', sw: 'Misingi yake minne ya maendeleo: watu, ardhi, siasa safi na uongozi bora. Na zaidi ya yote, kufanya kazi kwa bidii.' }, on: ['farmers'] },
    ],
  },
  {
    id: 'nationalise', name: { en: 'Nationalisation', sw: 'Kutaifisha' }, date: { en: '6 February 1967', sw: '6 Februari 1967' }, place: { en: 'Dar es Salaam', sw: 'Dar es Salaam' },
    on: ['names', 'tz', 'pl-dar'], view: ['dar', [38.2, -6.0], [39.6, -7.6]], mood: 0.5, src: 'Smith 1973, p. 171; Bjerk 2017, p. 85',
    beats: [
      { text: { en: 'The day after, the government nationalised all the banks, paying compensation to their owners.', sw: 'Siku iliyofuata, serikali ilitaifisha benki zote, na kuwalipa fidia wamiliki wake.' }, on: ['banks'], fx: 'rise' },
      { text: { en: 'In the following days: insurance companies, trading firms, mills and sisal estates, and majority shares in firms making cement, cigarettes, beer and shoes.', sw: 'Katika siku zilizofuata: kampuni za bima, za biashara, viwanda vya kusaga na mashamba ya mkonge, na hisa nyingi katika kampuni za saruji, sigara, bia na viatu.' }, on: ['banks', 'firms'], view: ['dar', 'tanga', [37.6, -6.5], [39.6, -7.5]] },
    ],
  },
  {
    id: 'code', name: { en: 'The Leadership Code', sw: 'Maadili ya Uongozi' }, date: { en: '1967', sw: '1967' }, place: { en: 'Part Five: the Arusha Resolution', sw: 'Sehemu ya Tano: Azimio la Arusha' },
    on: ['names', 'tz', 'dim'], view: TZ, mood: 0.25, src: 'TANU 1967, Part Five; Smith 1973, pp. 174, 194–195',
    beats: [
      { text: { en: 'The Declaration set rules for leaders, to stop corruption.', sw: 'Azimio liliweka kanuni kwa viongozi, ili kuzuia rushwa.' }, interact: 'code' },
      { text: { en: 'Nyerere sold his house in Magomeni, and his wife gave her poultry farm to a village co-operative.', sw: 'Nyerere aliuza nyumba yake ya Magomeni, na mkewe akatoa shamba lake la kuku kwa ushirika wa kijiji.' }, on: ['house'] },
      { text: { en: 'In 1969 Parliament even rejected Nyerere’s own bill to give ministers extra payments, saying it broke the spirit of the Declaration.', sw: 'Mwaka 1969 Bunge lilikataa hata muswada wa Nyerere mwenyewe wa malipo ya ziada kwa mawaziri, likisema unakiuka roho ya Azimio.' }, date: { en: '1969', sw: '1969' }, on: ['parliament'] },
    ],
  },
  {
    id: 'march', name: { en: 'Spreading the word', sw: 'Kueneza ujumbe' }, date: { en: 'October 1967', sw: 'Oktoba 1967' }, place: { en: 'Mara Region', sw: 'Mkoa wa Mara' },
    on: ['names', 'tz', 'pl-butiama', 'pl-musoma'], view: ['butiama', 'musoma', [34.6, -2.3], [33.4, -1.2]], mood: 0.3, src: 'Smith 1973, pp. 173, 176–181',
    beats: [
      { text: { en: 'TANU supporters marched through the countryside to spread the Declaration. Nyerere joined an eight-day march of 138 miles in Mara, his home region.', sw: 'Wafuasi wa TANU walitembea vijijini kueneza Azimio. Nyerere alijiunga na matembezi ya siku nane ya maili 138 mkoani Mara, kwao.' }, on: ['marchers'], fx: 'rise' },
      { text: { en: 'A new policy, Education for Self-Reliance, told schools to teach farming skills.', sw: 'Sera mpya, Elimu ya Kujitegemea, iliagiza shule zifundishe stadi za kilimo.' }, on: ['schools'], view: TZ },
    ],
  },
  {
    id: 'ujamaa', name: { en: 'Ujamaa villages', sw: 'Vijiji vya Ujamaa' }, date: { en: '1967–1970', sw: '1967–1970' }, place: { en: 'Ruvuma and beyond', sw: 'Ruvuma na kwingineko' },
    on: ['names', 'tz', 'pl-songea'], view: TZ, mood: 0.3, src: 'Smith 1973, p. 173; Bjerk 2017, pp. 86–89',
    beats: [
      { text: { en: 'Nyerere’s plan: families would move into villages and farm together. He was inspired by a commune in Ruvuma, started in 1962.', sw: 'Mpango wa Nyerere: familia zihamie vijijini na zilime pamoja. Alivutiwa na jumuiya moja ya Ruvuma, iliyoanzishwa mwaka 1962.' }, on: ['rda'], view: ['songea', [35.0, -10.0], [36.3, -11.3]] },
      { text: { en: 'By the end of 1970, about a thousand villages called themselves ujamaa. But farming rarely improved.', sw: 'Kufikia mwishoni mwa 1970, vijiji kama elfu moja vilijiita vya ujamaa. Lakini kilimo hakikuboreka mara nyingi.' }, date: { en: '1970', sw: '1970' }, on: ['villages-early'] },
    ],
  },
  {
    id: 'vijiji', name: { en: 'Moving the villages', sw: 'Kuhamisha vijiji' }, date: { en: '1973–1976', sw: '1973–1976' }, place: { en: 'Rural Tanzania', sw: 'Vijijini Tanzania' },
    on: ['names', 'tz'], view: TZ, mood: 0.7, src: 'Lal 2013, p. 98; Bjerk 2017, pp. 90–91; Shao 1986',
    note: { en: 'Figures differ: Nyerere said over 11 million people moved between 1973 and 1976.', sw: 'Takwimu zinatofautiana: Nyerere alisema zaidi ya watu milioni 11 walihamishwa kati ya 1973 na 1976.' },
    beats: [
      { text: { en: 'In the 1970s the government sped things up. Farmers who refused to move were treated as opponents, and police forced them into villages.', sw: 'Katika miaka ya 1970 serikali iliharakisha mambo. Wakulima waliokataa kuhama walichukuliwa kama wapinzani, na polisi waliwalazimisha kuhamia vijijini.' }, on: ['homes', 'police'], fx: 'boom' },
      { text: { en: 'Move through the years.', sw: 'Songa mbele kwa miaka.' }, on: ['homes'], interact: 'villagize' },
      { text: { en: 'Farming was badly disrupted. No village met its targets, food imports soared, and many villages needed famine relief.', sw: 'Kilimo kiliathirika vibaya. Hakuna kijiji kilichofikia malengo yake, uagizaji wa chakula uliongezeka sana, na vijiji vingi vilihitaji msaada wa chakula.' }, date: { en: '1978', sw: '1978' }, on: ['homes-done', 'hunger', 'dim'] },
    ],
  },
  {
    id: 'gains', name: { en: 'Schools and clinics', sw: 'Shule na zahanati' }, date: { en: '1970s', sw: 'Miaka ya 1970' }, place: { en: 'Tanzania', sw: 'Tanzania' },
    on: ['names', 'tz', 'homes-done'], view: TZ, mood: 0.2, src: 'Bjerk 2017, pp. 92–93; Legum & Mmari 1995',
    beats: [
      { text: { en: 'But villages brought schools and clinics closer to people. By 1978, 80% of children were in school.', sw: 'Lakini vijiji vililetea watu shule na zahanati karibu zaidi. Kufikia 1978, asilimia 80 ya watoto walikuwa shuleni.' }, date: { en: '1978', sw: '1978' }, on: ['schools', 'clinics'], fx: 'chime' },
      { text: { en: 'Adult literacy rose from 17% in 1960 to 63% by 1975.', sw: 'Watu wazima wanaojua kusoma na kuandika waliongezeka kutoka asilimia 17 mwaka 1960 hadi asilimia 63 kufikia 1975.' }, date: { en: '1960–1975', sw: '1960–1975' }, on: ['schools', 'clinics', 'books'] },
    ],
  },
  {
    id: 'end', name: { en: 'Stepping down', sw: 'Kung’atuka' }, date: { en: '1985', sw: '1985' }, place: { en: 'Dar es Salaam', sw: 'Dar es Salaam' },
    on: ['names', 'tz', 'pl-dar'], view: TZ, mood: 0.2, src: 'Bjerk 2017, pp. 124–126; Assensoh 1998, p. 29',
    beats: [
      { text: { en: 'In 1985 Nyerere stepped down: one of the few African leaders of his time to leave power by choice.', sw: 'Mwaka 1985 Nyerere aling’atuka: mmoja wa viongozi wachache wa Afrika wa wakati wake kuachia madaraka kwa hiari.' }, on: ['handover'], fx: 'chime' },
      { text: { en: 'His successor, Ali Hassan Mwinyi, opened up the economy. Nyerere saw it as abandoning his socialist ideals.', sw: 'Mrithi wake, Ali Hassan Mwinyi, alifungua uchumi. Nyerere aliona hilo kama kuacha misingi yake ya ujamaa.' } },
    ],
  },
  {
    id: 'legacy', name: { en: 'The legacy', sw: 'Urithi' }, date: { en: 'Today', sw: 'Leo' }, place: { en: 'Arusha', sw: 'Arusha' },
    on: ['names', 'tz', 'pl-arusha'], view: ['arusha', [35.6, -4.2], [37.6, -2.6]], mood: 0.1, src: 'Wikipedia 2026c; Lemelle',
    beats: [
      { text: { en: 'In Arusha, a monument marks the Declaration. In the 2000s, Tanzanian hip-hop artists brought its ideas of unity and equality back into song.', sw: 'Mjini Arusha, mnara unakumbuka Azimio. Katika miaka ya 2000, wasanii wa hip-hop wa Tanzania walirudisha mawazo yake ya umoja na usawa katika nyimbo.' }, on: ['monument', 'music'] },
    ],
  },
  {
    id: 'question', name: { en: 'Your turn', sw: 'Zamu yako' }, date: { en: 'Think about it', sw: 'Fikiria' }, place: { en: '', sw: '' },
    on: ['names', 'tz', 'dim'], view: TZ, mood: 0.1, src: 'Bjerk 2017, pp. 91–93; Legum & Mmari 1995; Pratt 1999',
    beats: [{ text: question.q, interact: 'question' }],
  },
];
