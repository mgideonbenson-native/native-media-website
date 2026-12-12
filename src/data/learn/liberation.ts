/**
 * African Intelligence: Learn — Dar es Salaam, capital of African liberation (1961–1994): sources and the "Go deeper" guide.
 *
 * HOW THIS FILE WAS MADE
 * Points summarise the English Wikipedia articles "Julius Nyerere", "FRELIMO", "Eduardo Mondlane", "Morogoro Conference",
 * "Solomon Mahlangu Freedom College", "TAZARA Railway", "Walter Rodney", "Pan-African Congress", "Frontline States",
 * "Decolonisation of Africa", "Uhuru Torch" and "Dar es Salaam" (revisions in `meta`), read 12 December 2026, and carry the
 * published work those articles cite. The quotation about Tanzania as "the radical capital" is from Leo Zeilig's biography of
 * Walter Rodney (chapter 8, republished by Africa Is a Country, 2022). Wording is ours. A historian should check these points
 * against the original works before a school launch.
 *
 * CARE: the story is about armed liberation struggles. It names the assassination of Eduardo Mondlane and notes criticism
 * of how some movements treated rivals; it has no graphic detail.
 */

export const meta = {
  title: 'Dar es Salaam, capital of African liberation',
  articles: [
    { title: 'Julius Nyerere', revision: '1391004331', url: 'https://en.wikipedia.org/w/index.php?title=Julius_Nyerere&oldid=1391004331' },
    { title: 'FRELIMO', revision: '1388969332', url: 'https://en.wikipedia.org/w/index.php?title=FRELIMO&oldid=1388969332' },
    { title: 'Eduardo Mondlane', revision: '1386606824', url: 'https://en.wikipedia.org/w/index.php?title=Eduardo_Mondlane&oldid=1386606824' },
    { title: 'Morogoro Conference', revision: '1384668655', url: 'https://en.wikipedia.org/w/index.php?title=Morogoro_Conference&oldid=1384668655' },
    { title: 'Solomon Mahlangu Freedom College', revision: '1339755824', url: 'https://en.wikipedia.org/w/index.php?title=Solomon_Mahlangu_Freedom_College&oldid=1339755824' },
    { title: 'TAZARA Railway', revision: '1388245523', url: 'https://en.wikipedia.org/w/index.php?title=TAZARA_Railway&oldid=1388245523' },
    { title: 'Walter Rodney', revision: '1390345898', url: 'https://en.wikipedia.org/w/index.php?title=Walter_Rodney&oldid=1390345898' },
    { title: 'Pan-African Congress', revision: '1385325830', url: 'https://en.wikipedia.org/w/index.php?title=Pan-African_Congress&oldid=1385325830' },
    { title: 'Frontline States', revision: '1378876572', url: 'https://en.wikipedia.org/w/index.php?title=Front_Line_States&oldid=1378876572' },
    { title: 'Decolonisation of Africa', revision: '1385520708', url: 'https://en.wikipedia.org/w/index.php?title=Decolonisation_of_Africa&oldid=1385520708' },
    { title: 'Uhuru Torch', revision: '1302046049', url: 'https://en.wikipedia.org/w/index.php?title=Uhuru_Torch&oldid=1302046049' },
    { title: 'Dar es Salaam', revision: '1387138760', url: 'https://en.wikipedia.org/w/index.php?title=Dar_es_Salaam&oldid=1387138760' },
  ],
  read: '12 December 2026',
};

/** The movements in the story, and when their countries became free. */
export const movements = [
  { name: 'FRELIMO', full: 'Mozambique Liberation Front', country: 'Mozambique', free: '25 June 1975', link: 'Founded in Dar es Salaam in 1962; headquarters in Dar es Salaam from 1963.', src: 'Sunday World 2014; Wikipedia 2026d' },
  { name: 'MPLA', full: 'People’s Movement for the Liberation of Angola', country: 'Angola', free: '11 November 1975', link: 'Spoke at the ANC’s Morogoro Conference in 1969.', src: 'ANC 1969; Wikipedia 2026d' },
  { name: 'ZAPU', full: 'Zimbabwe African People’s Union', country: 'Zimbabwe (then Rhodesia)', free: '18 April 1980', link: 'Spoke at the ANC’s Morogoro Conference in 1969.', src: 'ANC 1969; Wikipedia 2026d' },
  { name: 'SWAPO', full: 'South West Africa People’s Organisation', country: 'Namibia (then South West Africa)', free: '21 March 1990', link: 'Spoke at the ANC’s Morogoro Conference in 1969.', src: 'ANC 1969; Wikipedia 2026d' },
  { name: 'ANC', full: 'African National Congress', country: 'South Africa', free: 'April 1994 (first democratic election)', link: 'Its external mission was first based in Morogoro; it ran a school at Mazimbu from 1978 to 1992.', src: 'ANC 1997; Maaba 2004, pp. 289–292; Arnold 2010, pp. 126–127' },
];

export const people = [
  { name: 'Julius Nyerere', role: 'President of Tanganyika, then Tanzania, 1962–1985', text: 'Told the founding meeting of the OAU in 1963 that “Africa is not free”, hosted its Liberation Committee in Dar es Salaam, and chaired the Frontline States until 1985.', src: 'Smith 1973, p. 88; Bjerk 2017, p. 62; Arnold 2010, pp. 126–127' },
  { name: 'Eduardo Mondlane', role: 'First president of FRELIMO', text: 'A Mozambican anthropologist who left a university post in the United States to lead FRELIMO from Dar es Salaam. Killed by a bomb hidden in a book in 1969; who sent it is still disputed.', src: 'Almada 2009; Roberts 2017' },
  { name: 'Oliver Tambo', role: 'Leader of the ANC in exile', text: 'Led the ANC’s external mission, first based in Morogoro. Closed the 1969 Morogoro Conference and officially opened the ANC school at Mazimbu in 1985.', src: 'ANC 1969; ANC 1997; Maaba 2004, p. 289' },
  { name: 'Walter Rodney', role: 'Guyanese historian', text: 'Taught at the University of Dar es Salaam in 1966–67 and 1969–74, and wrote How Europe Underdeveloped Africa (1972), published in London and Dar es Salaam.', src: 'Harisch 2018; Zeilig 2022' },
  { name: 'George Magombe', role: 'Executive secretary of the OAU Liberation Committee', text: 'Opened the ANC’s Morogoro Conference in 1969.', src: 'ANC 1969' },
];

export const timeline = [
  { era: 'before', date: '9 Dec 1961', title: 'Tanganyika becomes independent; the Uhuru Torch is lit on Kilimanjaro', src: 'AllAfrica 2015' },
  { era: 'before', date: '25 Jun 1962', title: 'FRELIMO is founded in Dar es Salaam from three Mozambican groups, with Eduardo Mondlane as president', src: 'Sunday World 2014' },
  { era: 'capital', date: 'May 1963', title: 'The OAU is founded; Tanzania hosts its Liberation Committee in Dar es Salaam', src: 'Smith 1973, p. 88; Bjerk 2017, p. 62' },
  { era: 'capital', date: 'Sep 1964', title: 'FRELIMO begins its armed struggle in northern Mozambique', src: 'Wikipedia 2026d' },
  { era: 'capital', date: 'Dec 1965', title: 'After Rhodesia declares independence under white rule, Tanzania breaks off relations with Britain and loses British aid', src: 'Smith 1973, pp. 146–147; Bjerk 2017, p. 80' },
  { era: 'capital', date: '3 Feb 1969', title: 'Eduardo Mondlane is assassinated in Dar es Salaam', src: 'Almada 2009; Roberts 2017' },
  { era: 'capital', date: 'Apr 1969', title: 'The ANC holds its Morogoro Conference', src: 'ANC 1969' },
  { era: 'capital', date: '1970–1975', title: 'Tanzania, Zambia and China build the TAZARA railway from Dar es Salaam to Zambia', src: 'Robinson & Shambaugh 1994, p. 287; Monson 2009, p. 33' },
  { era: 'capital', date: '1972', title: 'Walter Rodney’s How Europe Underdeveloped Africa is published in London and Dar es Salaam', src: 'Zeilig 2022' },
  { era: 'capital', date: '19–27 Jun 1974', title: 'The Sixth Pan-African Congress meets at the University of Dar es Salaam, the first held in Africa', src: 'SNCC Digital Gateway; Said 1974, p. 3' },
  { era: 'capital', date: 'Apr 1975', title: 'The Frontline States are recognised as a committee of the OAU, with Nyerere as chair', src: 'Arnold 2010, pp. 126–127' },
  { era: 'after', date: '1975', title: 'Mozambique (25 June) and Angola (11 November) become independent', src: 'Wikipedia 2026d' },
  { era: 'after', date: '1978', title: 'The ANC opens its school at Mazimbu, near Morogoro, for young South Africans in exile', src: 'Maaba 2004, pp. 289–291' },
  { era: 'after', date: '18 Apr 1980', title: 'Zimbabwe becomes independent', src: 'Wikipedia 2026d; Bjerk 2017, pp. 110–111' },
  { era: 'after', date: '21 Mar 1990', title: 'Namibia becomes independent', src: 'Wikipedia 2026d' },
  { era: 'after', date: '1994', title: 'Nelson Mandela becomes President of South Africa; the Frontline States disband', src: 'Arnold 2010, pp. 126–127' },
];

export const interpretations = [
  { who: 'Julius Nyerere, 1963', view: '“The real humiliating truth is that Africa is not free; and therefore it is Africa which should take the necessary collective measures to free Africa.”', src: 'Smith 1973, p. 88' },
  { who: 'Leo Zeilig, biographer of Walter Rodney', view: 'Describes Tanzania in the late 1960s as “the radical capital, at that point, of the continent”, while warning that it was no “socialist nirvana”: a poor country, with plenty of conservatives too.', src: 'Zeilig 2022' },
  { who: 'Paul Bjerk, historian', view: 'Calls Zimbabwe’s independence in 1980 “a great foreign policy victory for Nyerere”.', src: 'Bjerk 2017, pp. 110–111' },
  { who: 'Critics in Mozambique', view: 'Fault Nyerere for backing FRELIMO when it detained and imprisoned rival Mozambican politicians.', src: 'Benzane' },
];

export const discussion = {
  secondary: [
    'Why did liberation movements from other countries base themselves in Tanzania rather than at home?',
    'What did Tanzania lose by supporting them? Use the break with Britain in 1965 as one example.',
    'Why did Zambia need a railway to Dar es Salaam? Trace the TAZARA route on a map.',
    'Choose one movement in the story. When did its country become free, and who led it?',
  ],
  university: [
    'Nyerere said in 1963 that “Africa is not free”. How far did Tanzania’s foreign policy follow from that idea, and what did it cost?',
    'Dar es Salaam was a meeting place for movements, diplomats, spies and scholars during the Cold War. How did that shape the city?',
    'Should host countries answer for how the movements they sheltered treated rivals and dissenters?',
    'Walter Rodney wrote How Europe Underdeveloped Africa in Dar es Salaam. How did the city’s politics shape his argument?',
  ],
};

export const bibliography: { key: string; ref: string }[] = [
  { key: 'AllAfrica 2015', ref: '“Tanzania: Man Who Took Uhuru Torch to Kilimanjaro Peak”. AllAfrica, read via Wikipedia (“Uhuru Torch”).' },
  { key: 'Almada 2009', ref: 'Almada, João Vaz de (31 January 2009). “Moçambique tem de descobrir Eduardo Mondlane”. Verdade.' },
  { key: 'ANC 1969', ref: 'African National Congress. “National Consultative Conference 1969” (the Morogoro Conference).' },
  { key: 'ANC 1997', ref: 'African National Congress (1997). “Appendix: ANC structures and personnel”. Further submissions to the Truth and Reconciliation Commission. Pretoria.' },
  { key: 'Arnold 2010', ref: 'Arnold, Guy (2010). The A to Z of the Non-Aligned Movement and Third World. Scarecrow Press.' },
  { key: 'Benzane', ref: 'Benzane, José. “Uria Simango: um homem, uma causa”. Cited by Wikipedia (“Julius Nyerere”) for criticism of Nyerere in Mozambique.' },
  { key: 'Bjerk 2017', ref: 'Bjerk, Paul (2017). Julius Nyerere. Athens, Ohio: Ohio University Press.' },
  { key: 'Brautigam 2010', ref: 'Brautigam, Deborah (2010). The Dragon’s Gift: The Real Story of China in Africa. Oxford University Press.' },
  { key: 'Hall & Peyman 1976', ref: 'Hall, Richard; Peyman, Hugh (1976). The Great Uhuru Railway: China’s Showpiece in Africa. London: Gollancz.' },
  { key: 'Harisch 2018', ref: 'Harisch, Immanuel R. (2018). Walter Rodney’s Dar es Salaam Years, 1966–1974 (thesis). University of Vienna.' },
  { key: 'Maaba 2004', ref: 'Maaba, Brown Bavusile (2004). “Alternative Schooling for South Africans: Notes on the Solomon Mahlangu Freedom College in Tanzania, 1978–1992”. The International Journal of African Historical Studies, 37 (2): 289–308.' },
  { key: 'Monson 2009', ref: 'Monson, Jamie (2009). Africa’s Freedom Railway: How a Chinese Development Project Changed Lives and Livelihoods in Tanzania. Indiana University Press.' },
  { key: 'Morrow et al. 2004', ref: 'Morrow, Seán; Maaba, Brown; Pulumani, Loyiso (2004). Education in Exile: SOMAFCO, the African National Congress School in Tanzania, 1978 to 1992. Cape Town: HSRC Press.' },
  { key: 'NYT 1975', ref: '“Tanzania Greets Train” (25 October 1975). Agence France-Presse, in The New York Times.' },
  { key: 'Roberts 2017', ref: 'Roberts, George (2017). “The assassination of Eduardo Mondlane: FRELIMO, Tanzania, and the politics of exile in Dar es Salaam”. Cold War History, 17 (1).' },
  { key: 'Roberts 2021', ref: 'Roberts, George (2021). Revolutionary State-Making in Dar es Salaam: African Liberation and the Global Cold War, 1961–1974. Cambridge University Press.' },
  { key: 'Robinson & Shambaugh 1994', ref: 'Robinson, Thomas W.; Shambaugh, David L., eds (1994). Chinese Foreign Policy: Theory and Practice. Oxford: Clarendon Press.' },
  { key: 'Said 1974', ref: 'Said, Abdulkadir N. (June 1974). “The Sixth Pan African Congress: Black Unity: Coming of Age in Dar-es-Salaam”. New Directions, 1 (4): 1–6.' },
  { key: 'Smith 1973', ref: 'Smith, William Edgett (1973). Nyerere of Tanzania. London: Victor Gollancz.' },
  { key: 'SNCC Digital Gateway', ref: '“6th Pan-African Congress”. SNCC Digital Gateway.' },
  { key: 'Sunday World 2014', ref: '“Dar-es-Salaam once a home for revolutionaries” (29 April 2014). Sunday World, South Africa.' },
  { key: 'Tanzania National Symbols', ref: '“Tanzania National Symbols”. Government of Tanzania website, archived 19 June 2014; read via Wikipedia (“Uhuru Torch”).' },
  { key: 'Wikipedia 2026d', ref: '“Decolonisation of Africa”. Wikipedia, read 12 December 2026. Used for independence dates and the start of FRELIMO’s armed struggle.' },
  { key: 'Zeilig 2022', ref: 'Zeilig, Leo (2022). A Revolutionary for Our Time: The Walter Rodney Story. Chicago: Haymarket Books. Chapter 8, “Class, Race, and Politics in Tanzania”, republished by Africa Is a Country.' },
];
