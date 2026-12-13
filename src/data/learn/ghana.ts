/**
 * African Intelligence: Learn — Ghana's independence: sources, evidence register and the "Go deeper" guide.
 *
 * HOW THIS FILE WAS MADE
 * Points summarise the English Wikipedia articles "Kwame Nkrumah", "Convention People's Party", "Gold Coast (British colony)"
 * and "Big Six (Ghana)" (revisions in `meta`), read 13 December 2026, and carry the published work those articles cite.
 * Where an article gives no citation for a point we cite the article itself. Wording is ours. A historian should check these
 * points against the original works before a school launch.
 * One conflict between the articles: "Gold Coast (British colony)" says the CPP won "a two-thirds majority of the 104 seats" in
 * 1951; "Kwame Nkrumah" (citing Birmingham 1998 and Bourret 1960) says 34 of the 38 seats contested on a party basis. The
 * assembly had 104 seats only from 1954, so we follow the second.
 *
 * EVIDENCE TAGS (house method): `recorded` = shown by written records and accepted by historians; `claim` = a claim or account
 * historians treat with care; `debated` = historians disagree; `myth` = a claim the evidence does not support;
 * `illustrative` = a shape that explains, not data (routes, positions, models).
 *
 * THE 3D MAP: terrain from AWS Terrain Tiles (Mapzen; sources include NASA SRTM), built with scripts/build-terrain.mjs.
 * Colour: Sentinel-2 cloudless 2016 by EOX (scripts/build-s2.mjs). Models (castle, fort, platform, flags, people, cocoa,
 * ballot boxes) are low-poly and made in Blender by scripts/ghana-models.py: illustrative. Christiansborg Castle, James Fort and
 * the Old Polo Ground are placed at their real positions; the march route and the people are illustrative.
 */

export const meta = {
  title: 'Ghana: the road to independence',
  articles: [
    { title: 'Kwame Nkrumah', revision: '1391180011', url: 'https://en.wikipedia.org/w/index.php?title=Kwame_Nkrumah&oldid=1391180011' },
    { title: 'Convention People’s Party', revision: '1388979188', url: 'https://en.wikipedia.org/w/index.php?title=Convention_People%27s_Party&oldid=1388979188' },
    { title: 'Gold Coast (British colony)', revision: '1390968393', url: 'https://en.wikipedia.org/w/index.php?title=Gold_Coast_(British_colony)&oldid=1390968393' },
    { title: 'Big Six (Ghana)', revision: '1386755464', url: 'https://en.wikipedia.org/w/index.php?title=Big_Six_(Ghana)&oldid=1386755464' },
  ],
  read: '13 December 2026',
};

/** Evidence register: every key claim in the story, with its tag. */
export const evidence: { claim: string; tag: 'recorded' | 'claim' | 'debated' | 'myth' | 'illustrative'; note: string; src: string }[] = [
  { claim: 'By the end of the 1940s the Gold Coast exported more than half of the world’s cocoa', tag: 'recorded', note: 'Cacao trees were introduced in 1878; cocoa was grown mostly by African farmers.', src: 'McLaughlin & Owusu-Ansah 1994' },
  { claim: 'The 1946 constitution gave Africans a majority on the Legislative Council', tag: 'recorded', note: 'Executive power stayed with the British governor.', src: 'Rooney 1988, pp. 26–27; McLaughlin & Owusu-Ansah 1994' },
  { claim: 'About 63,000 Second World War veterans lived in the Gold Coast', tag: 'recorded', note: 'Many could not find work. Gold Coast troops had served in Ethiopia and Burma.', src: 'Rooney 1988, pp. 38–39; McLaughlin & Owusu-Ansah 1994' },
  { claim: 'Colonial officers cut down cocoa trees with swollen-shoot disease, even those still bearing a crop', tag: 'recorded', note: 'The cutting angered farmers.', src: 'Kwame Nkrumah (Wikipedia)' },
  { claim: 'A boycott of foreign-owned shops over high prices began on 26 January 1948', tag: 'recorded', note: 'Led by Nii Kwabena Bonne II, Osu Alata Mantse.', src: 'Convention People’s Party (Wikipedia)' },
  { claim: 'On 28 February 1948 police fired on ex-servicemen marching to Christiansborg Castle, killing three', tag: 'recorded', note: 'Sergeant Adjetey, Private Odartey Lamptey and Corporal Attipoe. Many others were injured. It became known as the Christiansborg Cross-Roads shooting.', src: 'Rooney 1988, pp. 38–39; Convention People’s Party (Wikipedia); Big Six (Ghana) (Wikipedia)' },
  { claim: 'Who fired: Superintendent Colin Imray’s men on his order, or Imray himself after his men refused', tag: 'debated', note: 'The two accounts differ. Both name Imray, a British officer, as responsible.', src: 'Convention People’s Party (Wikipedia); Big Six (Ghana) (Wikipedia)' },
  { claim: 'The shooting set off days of rioting that spread beyond Accra', tag: 'recorded', note: 'The governor, Sir Gerald Creasy, declared a state of emergency.', src: 'Rooney 1988, pp. 38–39; Birmingham 1998, pp. 18–19; Convention People’s Party (Wikipedia)' },
  { claim: 'The route of the march and where the marchers were stopped on the map', tag: 'illustrative', note: 'The march was stopped at the Christiansborg crossroads on its way to the castle. The line and the crossroads on the map are approximate.', src: 'Convention People’s Party (Wikipedia)' },
  { claim: 'The British arrested six UGCC leaders, the Big Six, and held them in the north', tag: 'recorded', note: 'J. B. Danquah, Edward Akufo-Addo, William Ofori Atta, Ako Adjei, Emmanuel Obetsebi-Lamptey and Kwame Nkrumah. All were freed in April 1948.', src: 'Addo 1997, p. 85; Convention People’s Party (Wikipedia)' },
  { claim: 'The UGCC leaders blamed Nkrumah for the riots', tag: 'recorded', note: 'The split led to a new party.', src: 'Rooney 1988, pp. 40–43; Addo 1997, pp. 86–87' },
  { claim: 'Nkrumah’s youth wing adopted the slogan “Self-Government Now”', tag: 'recorded', note: 'The Committee on Youth Organization united students, ex-servicemen and market women.', src: 'Rooney 1988, pp. 40–43; Kwame Nkrumah (Wikipedia)' },
  { claim: 'The Convention People’s Party was launched on 12 June 1949 before about 60,000 people at the Old Polo Ground', tag: 'recorded', note: 'The crowd figure is an estimate.', src: 'Addo 1997, p. 88; Biney 2011, pp. 29–45' },
  { claim: 'The CPP’s symbol was a red cockerel', tag: 'recorded', note: 'Party colours (red, white and green) appeared on clothing, flags, vans and houses. Earlier politics had focused on the educated townspeople.', src: 'Fuller 2014, pp. 24–26; Hagan 1992' },
  { claim: 'Positive Action began with a general strike on 8 January 1950', tag: 'recorded', note: 'The strike turned violent. Nkrumah and other leaders were arrested on 22 January.', src: 'Rooney 1988, pp. 55–56; Kwame Nkrumah (Wikipedia)' },
  { claim: 'Nkrumah was jailed in James Fort, Accra', tag: 'recorded', note: 'Sentenced to three years in all.', src: 'Rooney 1988, pp. 55–56' },
  { claim: 'In February 1951 the CPP won 34 of the 38 seats contested on a party basis', tag: 'recorded', note: 'Described as the first general election under universal franchise in colonial Africa. Nkrumah won an Accra seat from prison. Another source says two-thirds of 104 seats; we follow the books cited here (see the method note).', src: 'Birmingham 1998, pp. 34–35; Bourret 1960, pp. 175–177' },
  { claim: 'Nkrumah was released on 12 February 1951 and asked to form a government the next day', tag: 'recorded', note: 'His title was Leader of Government Business; it became prime minister in 1952.', src: 'Bourret 1960, pp. 175–177; Rooney 1988, p. 61' },
  { claim: 'In the 1954 election the CPP won 71 of 104 seats', tag: 'recorded', note: 'The first all-elected assembly with an all-African cabinet.', src: 'Bourret 1960, pp. 183–186' },
  { claim: 'The National Liberation Movement wanted a federal Ghana', tag: 'recorded', note: 'Strong in Ashanti and the north; it wanted power for the regions and an upper house for chiefs.', src: 'Bourret 1960, pp. 187–191; Kwame Nkrumah (Wikipedia)' },
  { claim: 'A unitary or a federal state: which was better for Ghana', tag: 'debated', note: 'The CPP and the NLM disagreed. The compromise gave Ghana five regions with some devolved powers.', src: 'Bourret 1960, pp. 187–191; Kwame Nkrumah (Wikipedia)' },
  { claim: 'In May 1956 British Togoland voted to join the Gold Coast', tag: 'recorded', note: 'A UN plebiscite. Some southern Ewe opposed it.', src: 'McLaughlin & Owusu-Ansah 1994' },
  { claim: 'In the July 1956 election the CPP won 57% of the vote', tag: 'recorded', note: 'Enough for a two-thirds majority of the 104 seats.', src: 'McLaughlin & Owusu-Ansah 1994' },
  { claim: 'On 3 August 1956 the assembly voted for independence under the name Ghana', tag: 'recorded', note: 'In September the date was set: 6 March 1957.', src: 'Birmingham 1998, p. 58; Owusu-Ansah 2014, p. lii' },
  { claim: 'At midnight on 5–6 March 1957 Nkrumah declared “Ghana will be free forever”', tag: 'recorded', note: 'At the Old Polo Ground in Accra, before tens of thousands of people.', src: 'Rooney 1988, p. 5; Convention People’s Party (Wikipedia)' },
  { claim: 'Ghana was the first of Britain’s African colonies to win majority-rule independence', tag: 'recorded', note: 'The wording matters: Sudan, ruled jointly by Britain and Egypt, became independent in 1956.', src: 'Kwame Nkrumah (Wikipedia)' },
  { claim: 'Nkrumah told parliament Ghana must “set an example to all Africa”', tag: 'recorded', note: 'Independence Day, 6 March 1957.', src: 'Bourret 1960, p. 202' },
  { claim: 'The flag was designed by Theodosia Okoh; the black star stands for African freedom', tag: 'recorded', note: 'Red for the blood shed, gold for mineral wealth, green for the land.', src: 'Fuller 2014, pp. 29–33' },
  { claim: 'Guests included Richard Nixon, Ralph Bunche and the Duchess of Kent; over 100 reporters came', tag: 'recorded', note: 'Some accounts give over 600 reporters; that figure has no cited source.', src: 'Rooney 1988, pp. 4–6' },
  { claim: 'The 1958 Preventive Detention Act allowed jail for up to five years without trial', tag: 'recorded', note: 'Biographer David Birmingham says no measure did more to harm Nkrumah’s reputation.', src: 'Birmingham 1998, pp. 84–87' },
  { claim: 'In 1964 Ghana became a one-party state', tag: 'recorded', note: 'After a referendum that was neither free nor fair.', src: 'Mazrui 1966, pp. 9–17' },
  { claim: 'The army and police overthrew Nkrumah on 24 February 1966, while he was abroad', tag: 'recorded', note: 'Claims of foreign involvement are argued over and are not covered here.', src: 'Kwame Nkrumah (Wikipedia)' },
  { claim: 'The positions of people, ballot boxes, cocoa trees and the platform on the map', tag: 'illustrative', note: 'The castle, James Fort and the Old Polo Ground are at their real places; the models are simplified.', src: 'Rooney 1988' },
];

export const people = [
  { name: 'Kwame Nkrumah', role: 'CPP leader; prime minister 1952–1960, president 1960–1966', text: 'Came home in 1947 to run the UGCC, broke away to found the CPP in 1949, and led the Gold Coast to independence as Ghana. In power he became increasingly authoritarian.', src: 'Rooney 1988; Birmingham 1998' },
  { name: 'J. B. Danquah', role: 'UGCC leader', text: 'A founder of the United Gold Coast Convention who led its governing committee, and one of the Big Six. He clashed with Nkrumah over how fast to push for self-government.', src: 'Rooney 1988, pp. 36–37; Big Six (Ghana) (Wikipedia)' },
  { name: 'Sergeant Adjetey, Private Odartey Lamptey and Corporal Attipoe', role: 'Ex-servicemen killed on 28 February 1948', text: 'Veterans of the Second World War, shot by police as they marched to petition the governor at Christiansborg Castle.', src: 'Convention People’s Party (Wikipedia)' },
  { name: 'Nii Kwabena Bonne II', role: 'Osu Alata Mantse (a Ga chief)', text: 'Led the boycott of foreign-owned shops over high prices in early 1948.', src: 'Convention People’s Party (Wikipedia)' },
  { name: 'Komla Agbeli Gbedemah', role: 'CPP organiser', text: 'Ran the party while Nkrumah was in jail and built the 1951 election campaign, with vans and loudspeakers across the country.', src: 'Rooney 1988, pp. 56–57' },
  { name: 'Sir Charles Arden-Clarke', role: 'Governor, 1949–1957', text: 'Released Nkrumah after the 1951 election and asked him to form a government.', src: 'Bourret 1960, pp. 175–177; Rooney 1988, p. 61' },
  { name: 'Theodosia Okoh', role: 'Designer of Ghana’s flag', text: 'Her red, gold and green flag with a black star was raised at independence.', src: 'Fuller 2014, pp. 29–33' },
];

export const timeline = [
  { era: 'colony', date: '1878', title: 'Cacao trees are introduced; cocoa becomes the main cash crop', src: 'McLaughlin & Owusu-Ansah 1994' },
  { era: 'colony', date: '1946', title: 'A new constitution gives Africans a majority on the Legislative Council', src: 'Rooney 1988, pp. 26–27' },
  { era: 'colony', date: 'Aug 1947', title: 'The United Gold Coast Convention (UGCC) is founded', src: 'Kwame Nkrumah (Wikipedia)' },
  { era: 'colony', date: 'Dec 1947', title: 'Nkrumah starts work as UGCC general secretary at Saltpond', src: 'Rooney 1988, pp. 30–31' },
  { era: 'struggle', date: '28 Feb 1948', title: 'Police shoot ex-servicemen marching to Christiansborg Castle; riots follow', src: 'Rooney 1988, pp. 38–39' },
  { era: 'struggle', date: 'Mar–Apr 1948', title: 'The Big Six are detained, then freed', src: 'Addo 1997, p. 85' },
  { era: 'struggle', date: '12 Jun 1949', title: 'The Convention People’s Party is launched at the Old Polo Ground', src: 'Addo 1997, p. 88' },
  { era: 'struggle', date: 'Jan 1950', title: 'Positive Action: a general strike; Nkrumah is jailed', src: 'Rooney 1988, pp. 55–56' },
  { era: 'struggle', date: 'Feb 1951', title: 'The CPP wins the election; Nkrumah leaves prison to lead the government', src: 'Birmingham 1998, pp. 34–35; Rooney 1988, p. 61' },
  { era: 'struggle', date: '1954', title: 'An all-elected assembly; the CPP wins 71 of 104 seats', src: 'Bourret 1960, pp. 183–186' },
  { era: 'struggle', date: '1956', title: 'British Togoland votes to join; the CPP wins again; the assembly votes for independence', src: 'McLaughlin & Owusu-Ansah 1994; Birmingham 1998, p. 58' },
  { era: 'free', date: '6 Mar 1957', title: 'Ghana becomes independent', src: 'Rooney 1988, pp. 4–6' },
  { era: 'after', date: '1958', title: 'The Preventive Detention Act', src: 'Birmingham 1998, pp. 84–87' },
  { era: 'after', date: '1960', title: 'Ghana becomes a republic, with Nkrumah as president', src: 'Kwame Nkrumah (Wikipedia)' },
  { era: 'after', date: '1964', title: 'Ghana becomes a one-party state', src: 'Mazrui 1966, pp. 9–17' },
  { era: 'after', date: '1966', title: 'A military coup removes Nkrumah', src: 'Kwame Nkrumah (Wikipedia)' },
];

export const interpretations = [
  { who: 'David Birmingham, Nkrumah’s biographer', view: 'The 1948 riots began “the African Revolution”: the “model colony” had exploded.', src: 'Birmingham 1998, pp. 18–19' },
  { who: 'Nkrumah and the CPP', view: 'Independence needed one strong, unitary state and fast change led from Accra.', src: 'Bourret 1960, pp. 187–191' },
  { who: 'The National Liberation Movement', view: 'A federal state, with power for the regions and a role for chiefs, would protect Ashanti and the north from a CPP majority.', src: 'Bourret 1960, pp. 187–191; Kwame Nkrumah (Wikipedia)' },
  { who: 'Critics of Nkrumah’s later rule', view: 'Detention without trial and the one-party state undid the freedoms independence had promised.', src: 'Birmingham 1998, pp. 84–87; Mazrui 1966, pp. 9–17' },
];

export const discussion = {
  secondary: [
    'Why were ex-servicemen, cocoa farmers and townspeople all angry in 1948? Were their reasons the same?',
    'Nkrumah went from prison to leading the government in one day in 1951. What made the British change course?',
    'What does each colour and the black star on Ghana’s flag stand for? Why might the designer have chosen them?',
    'Nkrumah said Ghana must “set an example to all Africa”. What did he mean?',
  ],
  university: [
    'Compare the unitary and federal plans for Ghana. Whose interests did each protect?',
    'How did the CPP reach people the UGCC never reached? Use the party’s methods and symbols in your answer.',
    'Ten years after independence, Ghana was a one-party state and Nkrumah had been overthrown. How do you explain the change?',
    'The sources disagree on some numbers, such as the 1951 seats and the number of reporters in 1957. How should a historian handle that?',
  ],
};

export const bibliography: { key: string; ref: string }[] = [
  { key: 'Addo 1997', ref: 'Addo, Ebenezer Obiri (1997). Kwame Nkrumah: A Case Study of Religion and Politics in Ghana. Lanham: University Press of America.' },
  { key: 'Big Six (Ghana) (Wikipedia)', ref: '“Big Six (Ghana)”. Wikipedia, revision 1386755464, read 13 December 2026.' },
  { key: 'Biney 2011', ref: 'Biney, Ama (2011). The Political and Social Thought of Kwame Nkrumah. New York: Palgrave Macmillan.' },
  { key: 'Birmingham 1998', ref: 'Birmingham, David (1998). Kwame Nkrumah: The Father of African Nationalism. Revised edn. Athens: Ohio University Press.' },
  { key: 'Bourret 1960', ref: 'Bourret, F. M. (1960). Ghana: The Road to Independence, 1919–1957. Revised edn. Stanford: Stanford University Press.' },
  { key: 'Convention People’s Party (Wikipedia)', ref: '“Convention People’s Party”. Wikipedia, revision 1388979188, read 13 December 2026.' },
  { key: 'Fuller 2014', ref: 'Fuller, Harcourt (2014). Building the Ghanaian Nation-State: Kwame Nkrumah’s Symbolic Nationalism. New York: Palgrave Macmillan.' },
  { key: 'Hagan 1992', ref: 'Hagan, George P. (1992). “Nkrumah’s leadership style: an assessment from a cultural perspective”. In Arhin, Kwame (ed.), The Life and Work of Kwame Nkrumah.' },
  { key: 'Kwame Nkrumah (Wikipedia)', ref: '“Kwame Nkrumah”. Wikipedia, revision 1391180011, read 13 December 2026.' },
  { key: 'Mazrui 1966', ref: 'Mazrui, Ali (1966). “Nkrumah: the Leninist czar”. Transition, 26: 9–17.' },
  { key: 'McLaughlin & Owusu-Ansah 1994', ref: 'McLaughlin, James L.; Owusu-Ansah, David (1994). “Historical Setting”. In Berry, La Verle (ed.), Ghana: A Country Study. Washington: Library of Congress Federal Research Division. (Via “Gold Coast (British colony)”, Wikipedia, revision 1390968393.)' },
  { key: 'Owusu-Ansah 2014', ref: 'Owusu-Ansah, David (2014). Historical Dictionary of Ghana. 4th edn. Lanham: Rowman & Littlefield.' },
  { key: 'Rooney 1988', ref: 'Rooney, David (1988). Kwame Nkrumah: The Political Kingdom in the Third World. New York: St. Martin’s Press.' },
];
