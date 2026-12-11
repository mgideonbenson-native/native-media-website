/**
 * African Intelligence: Learn — the Arusha Declaration, 1967: sources and the "Go deeper" guide.
 *
 * HOW THIS FILE WAS MADE
 * Quotations come from the English text of the Declaration itself (TANU, 1967; Wikisource revision 13844760).
 * Other points summarise the English Wikipedia articles "Julius Nyerere" (revision 1384641792), "Ujamaa" (1383333299)
 * and "Arusha Declaration" (1369245517), read 11 December 2026, and carry the published work those articles cite.
 * Wording is ours. A historian should check these points against the original works before a school launch.
 */

export const meta = {
  title: 'The Arusha Declaration, 1967',
  articles: [
    { title: 'Arusha Declaration (text, Wikisource)', revision: '13844760', url: 'https://en.wikisource.org/w/index.php?title=Arusha_Declaration&oldid=13844760' },
    { title: 'Julius Nyerere', revision: '1384641792', url: 'https://en.wikipedia.org/w/index.php?title=Julius_Nyerere&oldid=1384641792' },
    { title: 'Ujamaa', revision: '1383333299', url: 'https://en.wikipedia.org/w/index.php?title=Ujamaa&oldid=1383333299' },
    { title: 'Arusha Declaration', revision: '1369245517', url: 'https://en.wikipedia.org/w/index.php?title=Arusha_Declaration&oldid=1369245517' },
  ],
  read: '11 December 2026',
};

/** The five parts of the Declaration, in its own words where quoted. */
export const parts = [
  { n: 'Part One', t: 'The TANU Creed', x: 'Equality and dignity for all, an equal say in government, and a state that controls the main means of production “so as to prevent the exploitation of one person by another”.', src: 'TANU 1967, Part One' },
  { n: 'Part Two', t: 'The Policy of Socialism', x: 'No exploitation; the major means of production owned by the peasants and workers through their government and co-operatives; socialism as “a way of life”.', src: 'TANU 1967, Part Two' },
  { n: 'Part Three', t: 'The Policy of Self-Reliance', x: '“The development of a country is brought about by people, not by money.” Its foundations: people, land, good policies and good leadership; above all, hard work.', src: 'TANU 1967, Part Three' },
  { n: 'Part Four', t: 'TANU Membership', x: 'Fewer but more committed members: people who accept the party’s beliefs.', src: 'TANU 1967, Part Four' },
  { n: 'Part Five', t: 'The Arusha Resolution', x: 'The Leadership Code: no shares, no directorships, no second salary and no houses rented to others for any TANU or government leader.', src: 'TANU 1967, Part Five' },
];

export const people = [
  { name: 'Julius Nyerere', role: 'President of Tanzania, 1962–1985; chair of TANU', text: 'Presented the Declaration to TANU’s leaders in Arusha and led its policies for nearly two decades. Sold his own house to follow the Leadership Code.', src: 'Smith 1973, pp. 170, 174; Bjerk 2017, pp. 124–125' },
  { name: 'TANU', role: 'Tanganyika African National Union, the ruling party', text: 'Issued the Declaration as its policy on socialism and self-reliance. Merged with Zanzibar’s ASP in 1977 to form Chama Cha Mapinduzi (CCM).', src: 'TANU 1967; Wikipedia 2026c' },
  { name: 'Ruvuma Development Association', role: 'A farming commune founded in 1962', text: 'Its example inspired Nyerere’s ujamaa villages.', src: 'Bjerk 2017, pp. 86–87' },
  { name: 'Ali Hassan Mwinyi', role: 'President of Tanzania from 1985', text: 'Opened up the economy. Nyerere saw these reforms as an abandonment of his socialist ideals.', src: 'Bjerk 2017, p. 126' },
];

export const timeline = [
  { era: 'before', date: '9 Dec 1961', title: 'Tanganyika becomes independent, led by Nyerere and TANU', src: 'Wikipedia 2026c' },
  { era: 'before', date: '1964', title: 'Tanganyika and Zanzibar unite as Tanzania', src: 'Wikipedia 2026c' },
  { era: 'before', date: 'Dec 1966', title: 'Nyerere tours half the country, urging self-reliance and socialism', src: 'Lal 2013, p. 96' },
  { era: 'declaration', date: 'Jan 1967', title: 'TANU’s National Executive meets in Arusha; Nyerere presents the Declaration', src: 'Smith 1973, p. 170' },
  { era: 'declaration', date: '5 Feb 1967', title: 'The Arusha Declaration is issued', src: 'Lal 2013, p. 96' },
  { era: 'declaration', date: 'Feb 1967', title: 'Banks nationalised the next day; insurance, trade, mills and sisal estates follow', src: 'Smith 1973, p. 171; Bjerk 2017, p. 85' },
  { era: 'declaration', date: 'Oct 1967', title: 'Nyerere joins an eight-day, 138-mile march in Mara to spread the Declaration', src: 'Smith 1973, pp. 176–181' },
  { era: 'declaration', date: '1969', title: 'Parliament rejects Nyerere’s bill for ministers’ gratuities as against the Declaration’s spirit', src: 'Smith 1973, pp. 194–195' },
  { era: 'declaration', date: 'End of 1970', title: 'About a thousand villages call themselves ujamaa', src: 'Smith 1973, p. 173' },
  { era: 'after', date: '1973–1976', title: 'Villagization speeds up; people are forced to move', src: 'Lal 2013, p. 98; Bjerk 2017, p. 91' },
  { era: 'after', date: '1977', title: 'TANU and Zanzibar’s ASP merge to form Chama Cha Mapinduzi (CCM)', src: 'Wikipedia 2026c' },
  { era: 'after', date: '1978', title: '80% of children are in school; no village has met its production targets', src: 'Bjerk 2017, pp. 91, 93' },
  { era: 'after', date: '1985', title: 'Nyerere steps down; Ali Hassan Mwinyi becomes president', src: 'Bjerk 2017, pp. 124–125' },
];

export const outcomes = {
  gains: [
    { t: 'Schools', x: 'By 1978, 80% of Tanzania’s children were in school.', src: 'Bjerk 2017, p. 93' },
    { t: 'Literacy', x: 'Adult literacy rose from 17% in 1960 to 63% by 1975.', src: 'Legum & Mmari 1995' },
    { t: 'Health', x: 'In the 1970s health centres more than doubled to 239, and rural dispensaries doubled to 2,600. Life expectancy rose from 37 in 1960 to 52 in 1984.', src: 'Bjerk 2017, p. 92; Legum & Mmari 1995' },
  ],
  costs: [
    { t: 'Forced moves', x: 'Police rounded up farmers who would not move. 13 million people were registered in 7,000 villages.', src: 'Bjerk 2017, p. 91' },
    { t: 'Farming', x: 'Rural production was badly disrupted; a 1978 survey found no village had met its targets, and many relied on famine relief.', src: 'Bjerk 2017, p. 91' },
    { t: 'The economy', x: 'Imports tripled in the 1970s while exports only doubled; losses from theft and corruption rose from 10 to nearly 70 million shillings between 1975 and 1977.', src: 'Bjerk 2017, p. 106' },
  ],
};

export const interpretations = [
  { who: 'Paul Bjerk, historian', view: '“The Arusha Declaration was a turning point in Tanzanian history and a widely influential speech in Africa… initially widely popular in the country. But there were also voices of dissent.”', src: 'Bjerk 2017, p. 82' },
  { who: 'Cranford Pratt, political scientist', view: 'Saw the ethical principles behind Nyerere’s socialism as the core of his legacy, whatever the economic results.', src: 'Pratt 1999' },
  { who: 'Critics of villagization', view: 'Forced resettlement disrupted farming, damaged the land and turned many rural people against the government.', src: 'Bjerk 2017, p. 91; Shao 1986; Ergas 1980' },
  { who: 'A. B. Assensoh, historian', view: 'In stepping down in 1985, Nyerere was “one of the few African leaders to have voluntarily, gracefully, and honourably bowed out”.', src: 'Assensoh 1998, p. 29' },
];

export const discussion = {
  secondary: [
    'In your own words, what did the Declaration mean by “self-reliance”?',
    'Why do you think the Leadership Code banned leaders from owning shares or renting out houses?',
    'List two things that improved after 1967 and two that went wrong.',
    'Ujamaa means “brotherhood” or “fraternity”. How does that idea fit the Declaration’s aims?',
  ],
  university: [
    'Can a state be both socialist and democratic, as the Declaration claimed? Use its Parts One and Two.',
    'Why did voluntary ujamaa villages give way to forced villagization in the 1970s?',
    'Weigh the social gains of the Ujamaa years against the economic costs. Is it fair to judge a policy by both at once?',
    'The Declaration warned against depending on aid and loans. How relevant is that argument today?',
  ],
};

export const bibliography: { key: string; ref: string }[] = [
  { key: 'Assensoh 1998', ref: 'Assensoh, A. B. (1998). African Political Leadership: Jomo Kenyatta, Kwame Nkrumah, and Julius K. Nyerere. Malabar, Florida: Krieger.' },
  { key: 'Bjerk 2017', ref: 'Bjerk, Paul (2017). Julius Nyerere. Athens, Ohio: Ohio University Press.' },
  { key: 'Ergas 1980', ref: 'Ergas, Zaki (1980). “Why Did the Ujamaa Village Policy Fail? Towards a Global Analysis”. The Journal of Modern African Studies, 18 (3): 387–410.' },
  { key: 'Lal 2013', ref: 'Lal, Priya (2013). “Maoism in Tanzania: Material Connections and Shared Imaginaries”. In Cook (ed.), Mao’s Little Red Book: A Global History. Cambridge University Press.' },
  { key: 'Legum & Mmari 1995', ref: 'Legum, Colin; Mmari, G. R. V., eds (1995). Mwalimu: The Influence of Nyerere. Britain-Tanzania Society.' },
  { key: 'Lemelle', ref: 'Lemelle, Sidney J. “‘Ni wapi Tunakwenda’: Hip Hop Culture and the Children of Arusha”. In Basu & Lemelle (eds), The Vinyl Ain’t Final: Hip Hop and the Globalization of Black Popular Culture, pp. 230–254. London: Pluto Press.' },
  { key: 'Plaut 2012', ref: 'Plaut, Martin (2 November 2012). “Africa’s bright future”. BBC News Magazine.' },
  { key: 'Pratt 1999', ref: 'Pratt, Cranford (1999). “Julius Nyerere: Reflections on the Legacy of his Socialism”. Canadian Journal of African Studies, 33 (1): 136–152.' },
  { key: 'Shao 1986', ref: 'Shao, John (1986). “The Villagization Program and the Disruption of the Ecological Balance in Tanzania”. Canadian Journal of African Studies, 20 (2): 219–239.' },
  { key: 'Smith 1973', ref: 'Smith, William Edgett (1973). Nyerere of Tanzania. London: Victor Gollancz.' },
  { key: 'TANU 1967', ref: 'TANU (1967). The Arusha Declaration and TANU’s Policy on Socialism and Self-Reliance. Dar es Salaam: Publicity Section, TANU. English text on Wikisource, revision 13844760.' },
  { key: 'Wikipedia 2026c', ref: '“Julius Nyerere”. Wikipedia, revision 1384641792, read 11 December 2026. Used only for points the article states without a specific source we could trace.' },
];
