/**
 * African Intelligence: Learn — the Battle of Adwa, 1896: sources and the "Go deeper" guide.
 *
 * HOW THIS FILE WAS MADE
 * Points summarise the English Wikipedia articles "Battle of Adwa", "First Italo-Ethiopian War", "Treaty of Wuchale",
 * "Menelik II", "Taytu Betul", "Treaty of Addis Ababa" and "Adwa Victory Day" (revisions in `meta`), read 12 December 2026,
 * and carry the published work those articles cite. The Italian words of Article 17 are from the treaty text quoted there.
 * Wording is ours. A historian should check these points against the original works before a school launch.
 *
 * THE 3D MAP: terrain from AWS Terrain Tiles (Mapzen; sources include NASA SRTM), built with scripts/build-terrain.mjs.
 * Heights are exaggerated ×2. Battlefield positions and routes are approximate and for illustration. The soldiers,
 * guns, tents, church and fort are low-poly models made in Blender (scripts/adwa-models.py): illustrative, not to scale.
 *
 * CARE: the story describes a battle with heavy loss of life, the mutilation of captured Eritrean soldiers and the killing
 * of some Italian prisoners. It names these plainly, without graphic detail.
 */

export const meta = {
  title: 'The Battle of Adwa, 1896',
  articles: [
    { title: 'Battle of Adwa', revision: '1387346483', url: 'https://en.wikipedia.org/w/index.php?title=Battle_of_Adwa&oldid=1387346483' },
    { title: 'First Italo-Ethiopian War', revision: '1370619360', url: 'https://en.wikipedia.org/w/index.php?title=First_Italo-Ethiopian_War&oldid=1370619360' },
    { title: 'Treaty of Wuchale', revision: '1389778146', url: 'https://en.wikipedia.org/w/index.php?title=Treaty_of_Wuchale&oldid=1389778146' },
    { title: 'Menelik II', revision: '1388881047', url: 'https://en.wikipedia.org/w/index.php?title=Menelik_II&oldid=1388881047' },
    { title: 'Taytu Betul', revision: '1351155402', url: 'https://en.wikipedia.org/w/index.php?title=Taytu_Betul&oldid=1351155402' },
    { title: 'Treaty of Addis Ababa', revision: '1358464481', url: 'https://en.wikipedia.org/w/index.php?title=Treaty_of_Addis_Ababa&oldid=1358464481' },
    { title: 'Adwa Victory Day', revision: '1384159917', url: 'https://en.wikipedia.org/w/index.php?title=Adwa_Victory_Day&oldid=1384159917' },
  ],
  read: '12 December 2026',
};

/** The two armies on 1 March 1896. */
export const armies = {
  ethiopia: [
    { t: 'Size', x: 'Estimates run from 73,000 to over 100,000 soldiers, about five times the Italian force, followed by a similar number of camp followers.', src: 'McLachlan 2011, p. 22; Uhlig 2003, p. 108' },
    { t: 'Provinces', x: 'Armies came from Shewa (Menelik, 25,000 rifles), Harar (Ras Makonnen, 15,000), Tigray (Ras Mengesha and Ras Alula, 12,000), Gondar, Wollo, Lasta, Gojjam and Semien (Empress Taytu, 3,000).', src: 'McLachlan 2011, p. 42' },
    { t: 'Weapons', x: 'Most soldiers carried rifles; there were also cavalry, spearmen and dozens of artillery pieces.', src: 'McLachlan 2011, p. 42; Uhlig 2003, p. 108' },
  ],
  italy: [
    { t: 'Size', x: 'Between 14,519 and 17,770 combat troops in four brigades, with 56 guns.', src: 'Marcus 1995, p. 173; Lewis 1988, pp. 116–117' },
    { t: 'Soldiers', x: 'Mostly Italian troops, many of them inexperienced conscripts, with battalions of Eritrean askaris.', src: 'Wikipedia 2026a' },
    { t: 'Problems', x: '“Inadequate maps, old-model guns, poor communication equipment and inferior footgear for the rocky ground.”', src: 'Prouty 1986, p. 155' },
  ],
};

export const people = [
  { name: 'Menelik II', role: 'Emperor of Ethiopia, 1889–1913', text: 'Rejected Italy’s reading of the Treaty of Wuchale, called the whole country to arms in 1895 and led the army at Adwa. After the victory he did not invade Eritrea, and won Italy’s recognition of Ethiopia’s independence.', src: 'Uhlig 2003, p. 108; Marcus 1995, pp. 174–177' },
  { name: 'Taytu Betul', role: 'Empress of Ethiopia', text: 'Took a hard line against Italy, marched north with the army and commanded her own gunners at Adwa. With Ras Mengesha she urged Menelik to commit his reserve.', src: 'UNESCO 2015; Hailemelekot 1998, p. 160' },
  { name: 'Ras Makonnen', role: 'Governor of Harar', text: 'Led the vanguard that won at Amba Alagi in December 1895, and at Adwa drove into the gap that cut off General Dabormida.', src: 'Henze 2000, p. 167; Hailemelekot 1998, p. 157' },
  { name: 'Ras Alula', role: 'Tigrayan commander', text: 'Was warned of the Italian night march by an informant and alerted the army.', src: 'Hailemelekot 1998, p. 154' },
  { name: 'Oreste Baratieri', role: 'Italian commander', text: 'Under pressure from Rome, agreed with his generals to attack on 1 March 1896. His army was destroyed.', src: 'Uhlig 2003, p. 109; Marcus 1995, p. 170' },
  { name: 'Matteo Albertone', role: 'Italian general', text: 'Followed the wrong pass in the night and was cut off; captured during the battle.', src: 'Hailemelekot 1998, pp. 153, 160' },
];

export const timeline = [
  { era: 'before', date: '2 May 1889', title: 'Menelik and Italy sign the Treaty of Wuchale, in Amharic and Italian versions', src: 'Rubenson 1964' },
  { era: 'before', date: 'Oct 1889', title: 'Italy tells European powers that Ethiopia is its protectorate', src: 'Rubenson 1964' },
  { era: 'before', date: '1895', title: 'Italian forces advance from Eritrea into Tigray', src: 'Wikipedia 2026a' },
  { era: 'war', date: 'Sep 1895', title: 'Menelik issues a call to arms to the whole country', src: 'Uhlig 2003, p. 108' },
  { era: 'war', date: '7 Dec 1895', title: 'Ethiopian victory at Amba Alagi', src: 'Henze 2000, p. 167' },
  { era: 'war', date: '21 Jan 1896', title: 'The Italian fort at Mekelle surrenders after its water is cut off', src: 'Prouty 1986, pp. 144–151' },
  { era: 'war', date: '29 Feb 1896', title: 'Baratieri’s generals argue for attack', src: 'Marcus 1995, p. 170; Lewis 1988, p. 117' },
  { era: 'war', date: '1 Mar 1896', title: 'The Battle of Adwa: the Italian army is destroyed', src: 'Hailemelekot 1998, pp. 153–172' },
  { era: 'after', date: '9 Mar 1896', title: 'Italian Prime Minister Crispi resigns after protests', src: 'Prouty 1986, pp. 159–160' },
  { era: 'after', date: '23 Oct 1896', title: 'Treaty of Addis Ababa: Italy cancels Wuchale and recognises Ethiopia’s independence', src: 'Marcus 1995, pp. 174–177' },
  { era: 'after', date: '1935–1941', title: 'Fascist Italy invades again and occupies Ethiopia until 1941', src: 'Roberts 1975, p. 740' },
];

export const interpretations = [
  { who: 'Richard Pankhurst, historian', view: 'The victory made Ethiopia, “in the eyes of many Africans… a beacon of independence in a continent almost entirely enslaved by European colonialism”.', src: 'Pankhurst 1998, pp. 191–192' },
  { who: 'Bahru Zewde, Ethiopian historian', view: '“Few events in the modern period have brought Ethiopia to the attention of the world as has the victory at Adwa.”', src: 'Zewde 1991, p. 81' },
  { who: 'Paul Henze, historian', view: 'Calls Adwa “a fundamental turning point in Ethiopian history”: Baratieri’s army was annihilated while Menelik’s stayed intact.', src: 'Henze 2000, pp. 170, 180' },
  { who: 'Why stop at Adwa?', view: 'Menelik did not pursue the Italians into Eritrea. Some sources allege a failure of nerve; David Levering Lewis sees foresight: a sweep into Eritrea might have turned Italy’s colonial war into a national crusade.', src: 'Prouty 1986, p. 161; Lewis 1988, p. 120; Marcus 1995, p. 176' },
];

export const discussion = {
  secondary: [
    'Explain in your own words why Article 17 of the Treaty of Wuchale led to war.',
    'Look at the 3D map. How did the mountains around Adwa affect the Italian night march?',
    'Name two leaders on the Ethiopian side and describe what each did at Adwa.',
    'Why is Adwa remembered across Africa, not only in Ethiopia?',
  ],
  university: [
    'Was Ethiopia’s victory mainly the result of its own preparation, or of Italian mistakes? Use the sources.',
    'Why did Menelik not invade Eritrea after Adwa? Weigh the arguments.',
    'How did Adwa shape Pan-African thought in the twentieth century?',
    'Casualty figures for Adwa differ widely. How should historians handle such numbers?',
  ],
};

export const bibliography: { key: string; ref: string }[] = [
  { key: 'Berkeley 1903', ref: 'Berkeley, George (1903). “The Campaign of Adowa and the Rise of Menelik”. The Geographical Journal, 21 (2).' },
  { key: 'Caulk 2002', ref: 'Caulk, Richard (2002). “Between the Jaws of Hyenas”: A Diplomatic History of Ethiopia (1876–1896). Wiesbaden: Harrassowitz.' },
  { key: 'Giglio 1965', ref: 'Giglio, Carlo (1965). “Article 17 of the Treaty of Uccialli”. Journal of African History, 6 (2): 221–235.' },
  { key: 'Hailemelekot 1998', ref: 'Hailemelekot, Abebe (1998). The Victory of Adwa: The First Victory of Africa over Colonialists. Addis Ababa: Commercial Printing Enterprise.' },
  { key: 'Henze 2000', ref: 'Henze, Paul B. (2000). Layers of Time: A History of Ethiopia. London: Hurst.' },
  { key: 'Lewis 1988', ref: 'Lewis, David Levering (1988). The Race to Fashoda: European Colonialism and African Resistance in the Scramble for Africa. London: Bloomsbury.' },
  { key: 'Marcus 1995', ref: 'Marcus, Harold G. (1995). The Life and Times of Menelik II: Ethiopia 1844–1913. Lawrenceville: Red Sea Press.' },
  { key: 'McLachlan 2011', ref: 'McLachlan, Sean (2011). Armies of the Adowa Campaign 1896: The Italian Disaster in Ethiopia. Oxford: Osprey.' },
  { key: 'Pankhurst 1998', ref: 'Pankhurst, Richard (1998). The Ethiopians: A History. Oxford: Blackwell.' },
  { key: 'Prouty 1986', ref: 'Prouty, Chris (1986). Empress Taytu and Menilek II: Ethiopia 1883–1910. Trenton: Red Sea Press.' },
  { key: 'Roberts 1975', ref: 'Roberts, A. D., ed. (1975). The Cambridge History of Africa, vol. 7. Cambridge University Press.' },
  { key: 'Rubenson 1964', ref: 'Rubenson, Sven (1964). “The Protectorate Paragraph of the Wichale Treaty”. The Journal of African History, 5 (2): 243–283.' },
  { key: 'Uhlig 2003', ref: 'Uhlig, Siegbert, ed. (2003). Encyclopaedia Aethiopica, vol. 1: A–C. Wiesbaden: Harrassowitz. Article “Adwa, battle of”.' },
  { key: 'UNESCO 2015', ref: 'UNESCO (2015). “Taytu Betul: The Rise of an Itege”. UNESCO Women in African History.' },
  { key: 'Wikipedia 2026a', ref: '“Battle of Adwa”. Wikipedia, read 12 December 2026. Used only for points the article states without a specific source we could trace, and for Adwa Victory Day.' },
  { key: 'Zewde 1991', ref: 'Zewde, Bahru (1991). A History of Modern Ethiopia, 1855–1974. London: James Currey.' },
];
