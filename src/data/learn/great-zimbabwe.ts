/**
 * African Intelligence: Learn — Great Zimbabwe: sources, evidence register and the "Go deeper" guide.
 *
 * HOW THIS FILE WAS MADE
 * Points summarise the English Wikipedia articles "Great Zimbabwe", "Kingdom of Zimbabwe", "Zimbabwe Bird" and "Karl Mauch"
 * (revisions in `meta`), read 12 December 2026, and carry the published work those articles cite. Where an article gives no
 * citation for a point we cite the article itself. Wording is ours. A historian should check these points against the
 * original works before a school launch.
 *
 * EVIDENCE TAGS (house method): `recorded` = shown by archaeology or written records and accepted by historians;
 * `claim` = an oral tradition or early account that historians treat with care; `debated` = historians disagree;
 * `myth` = a claim the evidence does not support; `illustrative` = a shape that explains, not data (routes, positions, models).
 *
 * THE 3D MAP: terrain from AWS Terrain Tiles (Mapzen; sources include NASA SRTM), built with scripts/build-terrain.mjs.
 * Colour: NASA Blue Marble (region) and Sentinel-2 cloudless 2016 by EOX (the site; scripts/build-s2.mjs).
 * Models (the Great Enclosure, the Hill Complex, houses, people, cattle, boats, a soapstone bird) are low-poly and made in
 * Blender by scripts/gz-models.py: illustrative. The two stone complexes are at about their real size and place.
 */

export const meta = {
  title: 'Great Zimbabwe',
  articles: [
    { title: 'Great Zimbabwe', revision: '1390347633', url: 'https://en.wikipedia.org/w/index.php?title=Great_Zimbabwe&oldid=1390347633' },
    { title: 'Kingdom of Zimbabwe', revision: '1387846767', url: 'https://en.wikipedia.org/w/index.php?title=Kingdom_of_Zimbabwe&oldid=1387846767' },
    { title: 'Zimbabwe Bird', revision: '1376991024', url: 'https://en.wikipedia.org/w/index.php?title=Zimbabwe_Bird&oldid=1376991024' },
    { title: 'Karl Mauch', revision: '1372017717', url: 'https://en.wikipedia.org/w/index.php?title=Karl_Mauch&oldid=1372017717' },
  ],
  read: '12 December 2026',
};

/** Evidence register: every key claim in the story, with its tag. */
export const evidence: { claim: string; tag: 'recorded' | 'claim' | 'debated' | 'myth' | 'illustrative'; note: string; src: string }[] = [
  { claim: 'Great Zimbabwe was built by the ancestors of the Shona', tag: 'recorded', note: 'The consensus of archaeologists since the 1950s at the latest.', src: 'Frederikse 1990, pp. 10–11; Pikirayi 2020' },
  { claim: 'Stone building began in the 11th century and went on until the 15th', tag: 'recorded', note: 'The city was abandoned in the 16th or 17th century.', src: 'Pikirayi 2020; Chirikure 2020' },
  { claim: 'The name means “houses of stone”', tag: 'debated', note: 'From dzimba dza mabwe, “houses of stone”; another reading is dzimba-hwe, “venerated houses”.', src: 'Lafon 1994; Garlake 1973, p. 13' },
  { claim: 'A Portuguese captain recorded the name in 1531', tag: 'recorded', note: 'Vicente Pegado of Sofala: “Symbaoe … signifies court”. He had not seen the site himself.', src: 'Newitt 2002, p. 39' },
  { claim: 'At its peak the city held up to 10,000 people', tag: 'debated', note: 'Older estimates said 18,000–20,000. No burials have been found to help count.', src: 'Chirikure et al. 2017' },
  { claim: 'The state centred on it covered about 50,000 km²', tag: 'debated', note: 'An estimate.', src: 'Pikirayi 2020' },
  { claim: 'The Hill Complex is the oldest part (11th–13th c.), then the Great Enclosure (13th–15th c.), then the Valley (14th–16th c.)', tag: 'recorded', note: 'Based on dating of finds; the exact sequence is still argued over.', src: 'Chirikure & Pikirayi 2008' },
  { claim: 'The Great Enclosure’s walls reach 11 m and run about 250 m, built without mortar', tag: 'recorded', note: 'The Conical Tower is about 5.5 m across and 9 m high.', src: 'Garlake 1973, p. 29' },
  { claim: 'The complexes were homes of successive kings', tag: 'debated', note: 'One reading; the “structuralist” reading gives each complex a different role.', src: 'Beach 1998; Chirikure & Pikirayi 2008; Huffman 2014; Collett, Vines & Hughes 1992' },
  { claim: 'Eight soapstone birds stood on monoliths, probably in the Hill Complex’s Eastern Enclosure', tag: 'recorded', note: 'They were not found in place, so where each stood is unknown.', src: 'Garlake 2002, p. 158; Garlake 1973, p. 119' },
  { claim: 'The birds represent the bateleur eagle, a messenger of God (Mwari)', tag: 'debated', note: 'A common reading; some suggest the African fish eagle.', src: 'Nelson 2019, p. 10; Zimbabwe Bird (Wikipedia)' },
  { claim: 'Great Zimbabwe replaced Mapungubwe as the main trading centre around 1300', tag: 'recorded', note: '', src: 'Chirikure et al. 2015; Pwiti 1991' },
  { claim: 'Gold and ivory went to the coast at Sofala and into the Indian Ocean trade', tag: 'recorded', note: 'Much of the city’s wealth came from controlling the routes from the plateau’s goldfields.', src: 'Mlambo 2014, p. 17; Delius et al. 2024' },
  { claim: 'Traders used the Save and Runde rivers, possibly in canoes', tag: 'debated', note: '“Possibly”: the route is reconstructed.', src: 'Hawarden 2018, pp. 65, 77' },
  { claim: 'Chinese porcelain, Persian glass beads and Arabian coins have been found at the site', tag: 'recorded', note: 'Including Longquan stoneware and blue-and-white porcelain of the 14th–15th centuries, probably via Kilwa.', src: 'Ndoro 2005; Zhao Bing' },
  { claim: 'Gold was worked at the site', tag: 'recorded', note: 'Crucibles and debris show gold was heated and made into wire and beads.', src: 'Vieri et al. 2023' },
  { claim: 'The cause of the decline is known', tag: 'myth', note: 'It is not. Several causes are proposed.', src: 'Pikirayi 2020' },
  { claim: 'A salt shortage drove people away', tag: 'claim', note: 'Shona oral tradition; possibly a figure of speech for worn-out land or resources.', src: 'Pikirayi 2006, p. 10' },
  { claim: 'Mutota led people north and founded the Mutapa state', tag: 'claim', note: 'Korekore oral tradition.', src: 'Pikirayi 2020' },
  { claim: 'Outsiders (Phoenicians, Arabs, the Queen of Sheba) built Great Zimbabwe', tag: 'myth', note: 'Colonial-era theories driven by racial prejudice.', src: 'Pikirayi 2020; Bent 1895; Karl Mauch (Wikipedia)' },
  { claim: 'Rhodesia censored archaeologists in the 1960s and 1970s', tag: 'recorded', note: 'Garlake and Summers left the country.', src: 'Garlake 2002, p. 24; Frederikse 1990, pp. 10–11; De Baets 2002, pp. 621–625' },
  { claim: 'South Africa returned four birds in 1981', tag: 'recorded', note: 'One remains at Groote Schuur in Cape Town.', src: 'Zimbabwe Bird (Wikipedia)' },
  { claim: 'The positions of people, cattle, boats, houses and routes on the map', tag: 'illustrative', note: 'Rivers and routes are approximate. The two stone complexes are placed from satellite images.', src: 'Hawarden 2018; Pikirayi 2020' },
];

export const people = [
  { name: 'Builders of Great Zimbabwe', role: 'Ancestors of the Shona, c. 1000–1600', text: 'Farmers, herders, stoneworkers and traders. Their rulers (mambo) built stone walls around their homes, and the state took tribute from over 150 local rulers based in their own smaller zimbabwes.', src: 'Pikirayi 2020; Beach 1980, p. 42; Owomoyela 2002, p. 7' },
  { name: 'Nyatsimba Mutota', role: 'Royal, in Korekore oral tradition', text: 'Said to have led part of the population north in search of salt and founded the Mutapa state.', src: 'Pikirayi 2020' },
  { name: 'Vicente Pegado', role: 'Portuguese captain at Sofala, 1531', text: 'Wrote down the name “Symbaoe”, which he heard from local people.', src: 'Newitt 2002, p. 39' },
  { name: 'Karl Mauch', role: 'German geologist, 1871', text: 'Reached the ruins in 1871 and claimed they were the biblical Ophir, refusing to believe local people had built them.', src: 'Karl Mauch (Wikipedia)' },
  { name: 'Cecil Rhodes', role: 'Colonial businessman and politician', text: 'Bought a soapstone bird taken from the site in 1889 and paid for J. T. Bent’s excavations in 1891.', src: 'Zimbabwe Bird (Wikipedia); Kaarsholm 1992' },
  { name: 'Gertrude Caton-Thompson', role: 'British archaeologist', text: 'Her excavations, published in 1931, showed the builders were Africans, while calling the site the work of an “infantile mind”.', src: 'Caton-Thompson 1931; Garlake 2002, p. 23' },
  { name: 'Peter Garlake', role: 'Archaeologist, Inspector of Monuments', text: 'Left Rhodesia under pressure after saying Africans built Great Zimbabwe. His books remain standard works.', src: 'De Baets 2002, pp. 621–625' },
];

export const timeline = [
  { era: 'rise', date: 'c. 1000', title: 'Farmers settle the hill; the ancestors of the Shona', src: 'Pikirayi 2020' },
  { era: 'rise', date: '1000s–1200s', title: 'The Hill Complex is built and lived in', src: 'Chirikure & Pikirayi 2008' },
  { era: 'rise', date: 'c. 1300', title: 'Great Zimbabwe replaces Mapungubwe as the main trading centre', src: 'Chirikure et al. 2015' },
  { era: 'rise', date: '1200s–1400s', title: 'The Great Enclosure is built', src: 'Chirikure & Pikirayi 2008' },
  { era: 'rise', date: '1300s–1400s', title: 'Chinese porcelain and Persian beads arrive via the Swahili coast', src: 'Zhao Bing; Ndoro 2005' },
  { era: 'decline', date: '1400s', title: 'Trade declines; new states rise at Mutapa and Khami', src: 'Newitt 2018; van Waarden 2012, p. 50' },
  { era: 'decline', date: '1531', title: 'Pegado records the name “Symbaoe” at Sofala', src: 'Newitt 2002, p. 39' },
  { era: 'decline', date: '1500s–1600s', title: 'The city is abandoned', src: 'Pikirayi 2020' },
  { era: 'colonial', date: '1871', title: 'Karl Mauch visits and claims it is Ophir', src: 'Karl Mauch (Wikipedia)' },
  { era: 'colonial', date: '1889', title: 'Willi Posselt cuts off a soapstone bird and sells it to Rhodes', src: 'Zimbabwe Bird (Wikipedia)' },
  { era: 'colonial', date: '1890s–1920s', title: 'Antiquarians loot the site and destroy its layers', src: 'Kaarsholm 1992' },
  { era: 'colonial', date: '1931', title: 'Caton-Thompson publishes evidence that the builders were African', src: 'Caton-Thompson 1931' },
  { era: 'colonial', date: '1960s–70s', title: 'Rhodesia censors what may be said about who built it', src: 'Garlake 2002, p. 24; Frederikse 1990' },
  { era: 'today', date: '1980', title: 'The new nation is named Zimbabwe; the bird goes on the flag', src: 'Garlake 2002, pp. 23–25' },
  { era: 'today', date: '1981', title: 'South Africa returns four birds', src: 'Zimbabwe Bird (Wikipedia)' },
  { era: 'today', date: '1986', title: 'Great Zimbabwe becomes a UNESCO World Heritage Site', src: 'UNESCO 1986' },
];

export const interpretations = [
  { who: 'David Beach; Shadreck Chirikure and Innocent Pikirayi', view: 'The complexes were built by successive kings. Power moved from the Hill to the Great Enclosure, then to the Valley.', src: 'Beach 1998; Chirikure & Pikirayi 2008' },
  { who: 'Thomas Huffman', view: 'A “structuralist” reading: the parts had different roles at the same time, with the Hill for ritual, the Great Enclosure for the king, and the Valley for townspeople.', src: 'Huffman 2014' },
  { who: 'Collett, Vines and Hughes', view: 'The dating of finds in the Valley does not support the structuralist reading.', src: 'Collett, Vines & Hughes 1992' },
  { who: 'Local communities', view: 'Great Zimbabwe is a living sacred landscape that belongs to the ancestors and Mwari, not only a ruin for archaeologists.', src: 'Fontein 2006' },
];

export const discussion = {
  secondary: [
    'Why do you think the people of Great Zimbabwe built with stone and no mortar? What made it possible?',
    'Follow the trade route on the 3D map from the plateau to Sofala. What went down to the coast and what came back?',
    'Why did some colonial writers refuse to believe Africans built Great Zimbabwe?',
    'Why did the new country in 1980 choose the name Zimbabwe and put the bird on its flag?',
  ],
  university: [
    'Compare the “successive kings” and “structuralist” readings. What evidence would settle the question?',
    'The cause of the decline is unknown. Weigh the proposed causes and say which evidence each rests on.',
    'How did colonial looting in the 1890s–1920s limit what archaeologists can know today?',
    'What happens when a site is both a national symbol and a sacred place for local communities?',
  ],
};

export const bibliography: { key: string; ref: string }[] = [
  { key: 'Beach 1980', ref: 'Beach, David (1980). The Shona and Zimbabwe 900–1850: An Outline of Shona History. Chapter “The Shona before 1450”. Heinemann / Pearson Education.' },
  { key: 'Beach 1998', ref: 'Beach, David (1998). “Cognitive archaeology and imaginary history at Great Zimbabwe”. Current Anthropology, 39 (1): 47–72.' },
  { key: 'Bent 1895', ref: 'Bent, J. Theodore (1895). The Ruined Cities of Mashonaland: Being a Record of Excavation and Exploration in 1891. 3rd edn. London: Longmans, Green.' },
  { key: 'Caton-Thompson 1931', ref: 'Caton-Thompson, Gertrude (1931). The Zimbabwe Culture: Ruins and Reactions. Oxford: Clarendon Press.' },
  { key: 'Chirikure & Pikirayi 2008', ref: 'Chirikure, Shadreck; Pikirayi, Innocent (2008). “Inside and outside the dry stone walls: revisiting the material culture of Great Zimbabwe”. Antiquity, 82 (318): 976–993.' },
  { key: 'Chirikure et al. 2015', ref: 'Chirikure, Shadreck et al. (2015). Mapungubwe Reconsidered: A Living Legacy. Exploring Beyond the Rise and Decline of the Mapungubwe State. Johannesburg: Real African Publishers.' },
  { key: 'Chirikure et al. 2017', ref: 'Chirikure, Shadreck; Moultrie, Tom; Bandama, Foreman; Dandara, Collet; Manyanga, Munyaradzi (2017). “What was the population of Great Zimbabwe (CE1000–1800)?”. PLOS ONE, 12 (6): e0178335.' },
  { key: 'Chirikure 2020', ref: 'Chirikure, Shadreck (2020). “New perspectives on the political economy of Great Zimbabwe”. Journal of Archaeological Research, 28: 139–186.' },
  { key: 'Collett, Vines & Hughes 1992', ref: 'Collett, D. P.; Vines, A. E.; Hughes, E. G. (1992). “The chronology of the Valley Enclosures: implications for the interpretation of Great Zimbabwe”. African Archaeological Review, 10: 139–161.' },
  { key: 'De Baets 2002', ref: 'De Baets, Antoon (2002). Censorship of Historical Thought: A World Guide, 1945–2000. London: Greenwood, pp. 621–625.' },
  { key: 'Delius et al. 2024', ref: 'Delius, Peter; Chewins, Linell; Forssman, Tim (2024). “Turning South African history upside down: ivory and gold production, the Indian Ocean trading system and the shaping of southern African society, 600–1900 AD”. Journal of Southern African Studies, 50 (3): 499–520.' },
  { key: 'Fontein 2006', ref: 'Fontein, Joost (2006). The Silence of Great Zimbabwe: Contested Landscapes and the Power of Heritage. London: UCL Press; and “Silence, destruction and closure at Great Zimbabwe: local narratives of desecration and alienation”, Journal of Southern African Studies, 32 (4): 771–794.' },
  { key: 'Frederikse 1990', ref: 'Frederikse, Julie (1990). None But Ourselves: Masses vs. Media in the Making of Zimbabwe. Harare: Oral Traditions Association of Zimbabwe with Anvil Press.' },
  { key: 'Garlake 1973', ref: 'Garlake, Peter (1973). Great Zimbabwe: New Aspects of Archaeology. London: Thames & Hudson.' },
  { key: 'Garlake 2002', ref: 'Garlake, Peter (2002). Early Art and Architecture of Africa. Oxford: Oxford University Press.' },
  { key: 'Hawarden 2018', ref: 'Hawarden, Rosanne (2018). “A tradition of large logboats on the Save River, south-eastern Zimbabwe?”. In Sarathi, Akshay (ed.), Early Maritime Cultures in East Africa and the Western Indian Ocean. Oxford: Archaeopress.' },
  { key: 'Huffman 2014', ref: 'Huffman, Thomas N. (2014). “Ritual space in the Zimbabwe culture”. Journal of Archaeological, Ethnographic and Experimental Studies, 6 (1): 4–39.' },
  { key: 'Kaarsholm 1992', ref: 'Kaarsholm, Preben (1992). “The past as battlefield in Rhodesia and Zimbabwe”. Collected Seminar Papers, Institute of Commonwealth Studies, 42.' },
  { key: 'Karl Mauch (Wikipedia)', ref: '“Karl Mauch”. Wikipedia, revision 1372017717, read 12 December 2026.' },
  { key: 'Lafon 1994', ref: 'Lafon, Michel (1994). “Shona class 5 revisited: a case against *ri as class 5 nominal prefix”. Zambezia, 21 (1): 51–80.' },
  { key: 'Mlambo 2014', ref: 'Mlambo, Alois S. (2014). A History of Zimbabwe. Cambridge: Cambridge University Press.' },
  { key: 'Ndoro 2005', ref: 'Ndoro, Webber (2005). “Great Zimbabwe”. Scientific American, 1 January 2005.' },
  { key: 'Nelson 2019', ref: 'Nelson, Jo (2019). Historium. London: Big Picture Press.' },
  { key: 'Newitt 2002', ref: 'Newitt, M. D. D. (2002). East Africa, vol. 2. Aldershot: Ashgate.' },
  { key: 'Newitt 2018', ref: 'Newitt, Malyn (2018). “Southern Zambezia states and Indian Ocean trade, 1450–1900”. Oxford Research Encyclopedia of African History.' },
  { key: 'Owomoyela 2002', ref: 'Owomoyela, Oyekan (2002). Culture and Customs of Zimbabwe. Westport: Greenwood Press.' },
  { key: 'Pikirayi 2006', ref: 'Pikirayi, Innocent (2006). “The demise of Great Zimbabwe, AD 1420–1550: an environmental re-appraisal”. In Cities in the World: 1500–2000, vol. 3. London: Routledge.' },
  { key: 'Pikirayi 2020', ref: 'Pikirayi, Innocent (2020). “Great Zimbabwe, 1100–1600 AD, rise, development, and demise of”. In Smith, C. (ed.), Encyclopedia of Global Archaeology. Springer, pp. 4696–4709.' },
  { key: 'Pwiti 1991', ref: 'Pwiti, Gilbert (1991). “Trade and economies in southern Africa: the archaeological evidence”. Zambezia, 18 (2): 119–129.' },
  { key: 'UNESCO 1986', ref: 'UNESCO World Heritage Centre. “Great Zimbabwe National Monument” (inscribed 1986). whc.unesco.org/en/list/364.' },
  { key: 'van Waarden 2012', ref: 'van Waarden, Catrien (2012). Butua and the End of an Era: The Effect of the Collapse of the Kalanga State on Ordinary Citizens. Oxford: Archaeopress.' },
  { key: 'Vieri et al. 2023', ref: 'Vieri, Jasmine; Chirikure, Shadreck; Lane, Paul; Martinón-Torres, Marcos (2023). “Archaeological science, globalisation, and local agency: gold in Great Zimbabwe”. Archaeological and Anthropological Sciences, 15 (8): 127.' },
  { key: 'Zhao Bing', ref: 'Zhao, Bing. “Chinese-style ceramics in East Africa from the 9th to 16th century”. Afriques (journals.openedition.org/afriques/1836).' },
  { key: 'Zimbabwe Bird (Wikipedia)', ref: '“Zimbabwe Bird”. Wikipedia, revision 1376991024, read 12 December 2026.' },
];
