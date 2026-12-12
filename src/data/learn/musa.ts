/**
 * African Intelligence: Learn — Mansa Musa and the Mali Empire: sources, evidence register and the "Go deeper" guide.
 *
 * HOW THIS FILE WAS MADE
 * Points summarise the English Wikipedia articles "Musa I of Mali", "Mali Empire", "Djinguereber Mosque", "Catalan Atlas",
 * "Timbuktu" and "Taghaza" (revisions in `meta`), read 12 December 2026, and carry the published work those articles cite.
 * Wording is ours. A historian should check these points against the original works before a school launch.
 *
 * EVIDENCE TAGS (house method): `recorded` = stated in a medieval source and accepted by historians; `claim` = a medieval
 * figure or story that historians treat as rhetoric or doubt; `debated` = historians disagree; `myth` = a modern claim the
 * evidence does not support; `illustrative` = a shape that explains, not data (routes, positions, models).
 *
 * THE 3D MAP: terrain from AWS Terrain Tiles (Mapzen; sources include NASA SRTM), heights exaggerated ×6, built with
 * scripts/build-terrain.mjs. Models (camels, the Mansa after the Catalan Atlas, mosque, pyramids, Cairo, scholars) are
 * low-poly and made in Blender by scripts/musa-models.py: illustrative, not to scale.
 */

export const meta = {
  title: 'Mansa Musa and the Mali Empire',
  articles: [
    { title: 'Musa I of Mali', revision: '1380333093', url: 'https://en.wikipedia.org/w/index.php?title=Musa_I_of_Mali&oldid=1380333093' },
    { title: 'Mali Empire', revision: '1390868354', url: 'https://en.wikipedia.org/w/index.php?title=Mali_Empire&oldid=1390868354' },
    { title: 'Djinguereber Mosque', revision: '1382896388', url: 'https://en.wikipedia.org/w/index.php?title=Djinguereber_Mosque&oldid=1382896388' },
    { title: 'Catalan Atlas', revision: '1390451481', url: 'https://en.wikipedia.org/w/index.php?title=Catalan_Atlas&oldid=1390451481' },
    { title: 'Timbuktu', revision: '1389922419', url: 'https://en.wikipedia.org/w/index.php?title=Timbuktu&oldid=1389922419' },
    { title: 'Taghaza', revision: '1378233663', url: 'https://en.wikipedia.org/w/index.php?title=Taghaza&oldid=1378233663' },
  ],
  read: '12 December 2026',
};

/** Evidence register: every key claim in the story, with its tag. */
export const evidence: { claim: string; tag: 'recorded' | 'claim' | 'debated' | 'myth' | 'illustrative'; note: string; src: string }[] = [
  { claim: 'Musa ruled Mali from about 1312 to about 1337, as its ninth mansa', tag: 'recorded', note: 'Dates are approximate; his death is dated 1332 or 1337 by different readings.', src: 'Levtzion 1963, pp. 350, 353' },
  { claim: 'His predecessor sailed into the Atlantic and never returned', tag: 'debated', note: 'Musa’s own account, reported in Cairo; some historians think he took power and explained it this way.', src: 'Levtzion & Hopkins 2000; Gomez 2018' },
  { claim: 'Mali’s wealth came from taxing the salt and gold trade', tag: 'recorded', note: 'Gold from Bambuk and Bure; salt from the northern desert.', src: 'National Geographic 2022; Gomez 2018, pp. 107–108' },
  { claim: 'West Africa supplied about two thirds of the gold in the medieval Mediterranean', tag: 'debated', note: 'An estimate, not a measurement.', src: 'Cartwright 2019' },
  { claim: 'The hajj took place in 1324–1325', tag: 'recorded', note: 'Musa left his son Muhammad to rule in his absence.', src: 'Levtzion & Hopkins 2000, p. 268' },
  { claim: 'The caravan carried 80 camel-loads of gold and thousands of people', tag: 'claim', note: 'Figures vary widely between writers; historians read them as rhetoric, not counts.', src: 'Schultz 2006; Collet 2019' },
  { claim: 'The caravan included many enslaved people', tag: 'recorded', note: 'Gomez estimates Mali may have captured over 6,000 people a year in the years before the hajj.', src: 'Gomez 2018, p. 107' },
  { claim: 'Arrival in Cairo in July 1324; three days by the pyramids; across the Nile on 19 July', tag: 'recorded', note: '', src: 'Levtzion & Hopkins 2000, p. 355' },
  { claim: 'Musa bowed to the sultan “for God alone”', tag: 'recorded', note: '', src: 'Gomez 2018, p. 116' },
  { claim: 'The price of gold in Cairo fell from 25 to under 22 dirhams a mithqal for twelve years', tag: 'debated', note: 'Al-Umari’s report; Schultz argues the fall was within normal fluctuation.', src: 'Levtzion & Hopkins 2000, p. 271; Schultz 2006' },
  { claim: 'Musa “crashed Egypt’s economy”', tag: 'myth', note: 'Goes beyond what the sources show.', src: 'Schultz 2006' },
  { claim: 'Many pilgrims died on the way home and Musa borrowed money', tag: 'recorded', note: '', src: 'Gomez 2018, pp. 118–120' },
  { claim: 'Al-Sahili came to Mali with Musa', tag: 'recorded', note: '', src: 'Hunwick 1990, pp. 60–61' },
  { claim: 'Al-Sahili designed the Djinguereber Mosque', tag: 'myth', note: 'He is attested only for a royal audience chamber; the mosque’s design is a West African tradition.', src: 'Hunwick 1990, pp. 59–66; Prussin 1986; Aradeon 1989' },
  { claim: 'The Djinguereber Mosque was completed in 1327 and is a World Heritage Site', tag: 'recorded', note: 'Inscribed in 1988.', src: 'UNESCO 1988' },
  { claim: 'The Catalan Atlas calls him the richest king “of all these lands”', tag: 'recorded', note: 'Often misquoted as a global, all-time superlative.', src: 'Cresques Project; Collet 2022' },
  { claim: 'Musa was the richest person who ever lived', tag: 'myth', note: 'His wealth cannot be calculated; modern dollar figures are unsound.', src: 'Collet 2019, p. 106' },
  { claim: 'The hajj route shown on the map', tag: 'illustrative', note: 'The sources do not record the route exactly.', src: 'Gomez 2018, p. 4' },
];

export const people = [
  { name: 'Mansa Musa', role: 'Ruler of Mali, c. 1312–c. 1337', text: 'Made the pilgrimage to Mecca in 1324–1325, which made him famous across North Africa, the Middle East and Europe. Brought scholars back to Mali.', src: 'Levtzion 1963, p. 353; Gomez 2018, pp. 114–120' },
  { name: 'Al-Nasir Muhammad', role: 'Mamluk sultan of Egypt', text: 'Received Musa in Cairo in 1324 and exchanged gifts with him; later helped him on his return.', src: 'Gomez 2018, pp. 116–120' },
  { name: 'Al-Umari', role: 'Arabic writer in Cairo, c. 1337', text: 'Collected accounts of Musa’s visit from Cairo officials. Most of what we know about the hajj comes through him and Ibn Khaldun.', src: 'Levtzion & Hopkins 2000, pp. 268–271' },
  { name: 'Abu Ishaq al-Sahili', role: 'Andalusian poet and scholar', text: 'Met Musa on his return journey and came to Mali. Long credited as the architect of Timbuktu’s mosque, a claim historians now reject.', src: 'Hunwick 1990, pp. 59–66' },
  { name: 'Cresques Abraham', role: 'Cartographer in Majorca', text: 'Made the Catalan Atlas of 1375, with its famous picture of Musa holding gold.', src: 'Cresques Project' },
];

export const timeline = [
  { era: 'before', date: 'c. 1235', title: 'The Mali Empire is founded under Sunjata', src: 'Levtzion 1963' },
  { era: 'before', date: 'c. 1312', title: 'Musa becomes mansa', src: 'Levtzion 1963, p. 353' },
  { era: 'hajj', date: '1324', title: 'Musa sets out on the hajj', src: 'Levtzion & Hopkins 2000, p. 268' },
  { era: 'hajj', date: '19 Jul 1324', title: 'The caravan enters Cairo after camping by the pyramids', src: 'Levtzion & Hopkins 2000, p. 355' },
  { era: 'hajj', date: '18 Oct 1324', title: 'Musa leaves Cairo with the official caravan to Mecca', src: 'Collet 2019, p. 111' },
  { era: 'hajj', date: '1325', title: 'A hard journey home; Musa borrows money in Egypt', src: 'Gomez 2018, pp. 118–120' },
  { era: 'after', date: '1327', title: 'The Djinguereber Mosque in Timbuktu is completed', src: 'UNESCO 1988' },
  { era: 'after', date: 'c. 1337', title: 'Musa dies', src: 'Levtzion 1963, p. 350' },
  { era: 'after', date: '1352', title: 'The traveller Ibn Battuta crosses the Sahara via Taghaza to visit Mali', src: 'Levtzion & Hopkins 2000, p. 282' },
  { era: 'after', date: '1375', title: 'The Catalan Atlas shows Musa holding gold', src: 'Cresques Project' },
  { era: 'after', date: '1988', title: 'Timbuktu’s mosques are inscribed as a World Heritage Site', src: 'UNESCO 1988' },
];

export const interpretations = [
  { who: 'Hadrien Collet, historian', view: 'Musa’s wealth is impossible to calculate. The chroniclers were saying he had more gold than they thought possible, not giving numbers.', src: 'Collet 2019, p. 106' },
  { who: 'Warren Schultz, historian', view: 'The famous fall in Cairo’s gold price was within the normal range of fluctuation in Mamluk Egypt.', src: 'Schultz 2006' },
  { who: 'Michael Gomez, historian', view: 'The gold Musa carried probably represented years of tribute gathered in his early reign, and the caravan included many thousands of enslaved people.', src: 'Gomez 2018, pp. 105, 107' },
  { who: 'Mande oral tradition', view: 'Musa is a smaller figure than the founders of Mali, and some griots criticise him for spending the empire’s wealth.', src: 'Gomez 2018, pp. 92–93; Niane 1984' },
];

export const discussion = {
  secondary: [
    'Why did salt and gold travel in opposite directions across the Sahara?',
    'Most of what we know about Musa was written by people in Cairo. How might that shape the story?',
    'Why do you think the Catalan Atlas showed Musa holding gold?',
    'Find Timbuktu on the 3D map. Why was it a good place for trade and learning?',
  ],
  university: [
    'The chroniclers’ numbers for Musa’s caravan vary widely. How should historians use such figures?',
    'Weigh al-Umari’s account of Cairo’s gold price against Schultz’s reappraisal.',
    'Why has the “al-Sahili as architect” story lasted so long, and what does its rejection tell us?',
    'Why might Musa be more famous outside Mali than within Mande oral tradition?',
  ],
};

export const bibliography: { key: string; ref: string }[] = [
  { key: 'Aradeon 1989', ref: 'Aradeon, Susan B. (1989). “Al-Sahili: the historians’ myth of architectural technology transfer from North Africa”. Journal des africanistes, 59 (1–2): 99–131.' },
  { key: 'Bell 1972', ref: 'Bell, Nawal Morcos (1972). “The age of Mansa Musa of Mali: problems in succession and chronology”. International Journal of African Historical Studies, 5 (2): 221–234.' },
  { key: 'Cartwright 2019', ref: 'Cartwright, Mark (2019). “The Gold Trade of Ancient & Medieval West Africa”. World History Encyclopedia.' },
  { key: 'Collet 2019', ref: 'Collet, Hadrien (2019). “Échos d’Arabie. Le pèlerinage à La Mecque de Mansa Musa (724–725/1324–1325) d’après de nouvelles sources”. History in Africa, 46: 105–135.' },
  { key: 'Collet 2022', ref: 'Collet, Hadrien (2022). Le sultanat du Mali. Histoire régressive d’un empire médiéval. Paris: CNRS Éditions.' },
  { key: 'Cresques Project', ref: '“The Cresques Project: Panel III” (translation of the Catalan Atlas, 1375). cresquesproject.net.' },
  { key: 'De Villiers & Hirtle 2007', ref: 'De Villiers, Marq; Hirtle, Sheila (2007). Timbuktu: Sahara’s Fabled City of Gold. New York: Walker.' },
  { key: 'Gomez 2018', ref: 'Gomez, Michael A. (2018). African Dominion: A New History of Empire in Early and Medieval West Africa. Princeton University Press.' },
  { key: 'Hunwick 1990', ref: 'Hunwick, J. O. (1990). “An Andalusian in Mali: a contribution to the biography of Abū Isḥāq al-Sāḥilī, c. 1290–1346”. Paideuma, 36: 59–66.' },
  { key: 'Levtzion 1963', ref: 'Levtzion, Nehemia (1963). “The thirteenth- and fourteenth-century kings of Mali”. Journal of African History, 4 (3): 341–353.' },
  { key: 'Levtzion & Hopkins 2000', ref: 'Levtzion, Nehemia; Hopkins, J. F. P., eds (2000). Corpus of Early Arabic Sources for West African History. Princeton: Markus Wiener. Includes al-Umari, Ibn Khaldun and Ibn Battuta in translation.' },
  { key: 'National Geographic 2022', ref: '“Mansa Musa (Musa I of Mali)”. National Geographic Education (archived 19 August 2022).' },
  { key: 'Niane 1984', ref: 'Niane, D. T. (1984). “Mali and the second Mandingo expansion”. In UNESCO General History of Africa, vol. 4, pp. 117–171.' },
  { key: 'Orum 2019', ref: 'Orum, Anthony M., ed. (2019). The Wiley-Blackwell Encyclopedia of Urban and Regional Studies. Wiley-Blackwell.' },
  { key: 'Prussin 1986', ref: 'Prussin, Labelle (1986). Hatumere: Islamic Design in West Africa. Berkeley: University of California Press.' },
  { key: 'Schultz 2006', ref: 'Schultz, Warren (2006). “Mansa Mūsā’s gold in Mamluk Cairo: a reappraisal of a world civilizations anecdote”. In Pfeiffer & Quinn (eds), History and Historiography of Post-Mongol Central Asia and the Middle East. Wiesbaden: Harrassowitz.' },
  { key: 'UNESCO 1988', ref: 'UNESCO World Heritage Committee (1988). Report of the twelfth session: inscription of Timbuktu (SC-88/CONF.001/13).' },
];
