/**
 * African Intelligence: Learn — The Kagera War (Uganda–Tanzania War), 1978–1979.
 *
 * HOW THIS FILE WAS MADE
 * Every point summarises the English Wikipedia article "Uganda–Tanzania War" (revision 1388384216, read 11 December 2026)
 * and carries the published work that article cites for it (`src`). Wording is ours; the facts are theirs.
 * Points where sources disagree carry `contested` text. Nothing here is invented: if a fact has no source, it does not belong here.
 * Before a public school launch, a historian should check these points against the original books.
 */

export type Side = 'tz' | 'ug' | 'rebel' | 'other';
export type Source = string; // "Author year, p. X" — keys match `bibliography` below

export const meta = {
  title: 'The Kagera War, 1978–1979',
  wikipedia: { title: 'Uganda–Tanzania War', revision: '1388384216', url: 'https://en.wikipedia.org/w/index.php?title=Uganda%E2%80%93Tanzania_War&oldid=1388384216', read: '11 December 2026' },
  names: [
    { name: 'Kagera War', local: 'Vita vya Kagera', where: 'in Tanzania' },
    { name: '1979 Liberation War', local: '', where: 'in Uganda' },
    { name: 'Uganda–Tanzania War', local: '', where: 'in most international histories' },
  ],
  namesSrc: 'Lubega 2014a',
};

export const stats = [
  { value: 8, suffix: ' months', label: 'From the first Ugandan incursion (9 October 1978) to the securing of the Sudan border (3 June 1979)', src: 'Avirgan & Honey 1983, pp. 54, 195–196' },
  { value: 1900, suffix: ' km²', label: 'The Kagera Salient: the strip of Tanzania that Uganda claimed (about 720 square miles)', src: 'Darnton 1978a' },
  { value: 150000, prefix: '', suffix: '+', label: 'People in Tanzania’s forces after mobilisation, up from fewer than 40,000', src: 'Lupogo 2001, p. 83; Cooper & Fontanellaz 2015, p. 27' },
  { value: 1500, prefix: 'About ', suffix: '', label: 'Tanzanian civilians killed by the Uganda Army in Kagera', src: 'Avirgan & Honey 1983, p. 196' },
];

export const objectives = [
  'Explain the long-term and short-term causes of the war.',
  'Trace the campaign on a map, from the Kagera River to the Sudan border.',
  'Compare competing accounts of how the war began, and judge the evidence behind each.',
  'Assess the consequences for Tanzania, for Uganda and for the Organisation of African Unity’s rule of non-interference.',
];

/* ---------------------------------------------------------------- causes */
export const causes = [
  { kind: 'long', year: 'Before 1914', title: 'A border drawn by colonial officials', text: 'The Uganda–Tanzania border was negotiated by British and German colonial officials before the First World War. It follows the line of 1° south, not the Kagera River, which flows about 29 km (18 miles) further south.', src: 'Darnton 1978a' },
  { kind: 'long', year: '1971', title: 'Amin takes power', text: 'Colonel Idi Amin overthrew President Milton Obote in a military coup. Julius Nyerere, Tanzania’s president and Obote’s ally, refused to recognise the new government and gave Obote and his supporters asylum.', src: 'Roberts 2017, p. 155' },
  { kind: 'long', year: '1972', title: 'A failed invasion and an uneasy peace', text: 'With Nyerere’s approval, Ugandan exiles tried and failed to invade Uganda. Amin bombed Tanzanian border towns. Somalia’s president, Siad Barre, mediated the Mogadishu Agreement: both armies were to stay at least 10 km from the border and stop backing each other’s opponents.', src: 'Roberts 2017, p. 155; Cooper & Fontanellaz 2015, pp. 6–7' },
  { kind: 'long', year: '1972–1977', title: 'Uganda’s economy and army under strain', text: 'Amin expelled thousands of Ugandan Asians in his “economic war” and handed their businesses to others, with disastrous economic results, made worse by a United States boycott of Ugandan coffee. He rewarded loyal soldiers and violently purged others from the army.', src: 'Roberts 2017, pp. 155–156' },
  { kind: 'long', year: '1977', title: 'The region falls apart', text: 'Relations between Tanzania and Kenya soured and the East African Community collapsed. Amin repeatedly threatened to invade Tanzania; Nyerere repeatedly denounced him.', src: 'Roberts 2017, p. 155' },
  { kind: 'short', year: '1977–1978', title: 'A split inside the Uganda Army', text: 'Soldiers loyal to Vice-President Mustafa Adrisi clashed with Amin’s supporters. In April 1978 Adrisi was badly hurt in a suspicious car accident and Amin stripped him of his posts, then dismissed ministers and officers. Amin’s base in the army narrowed.', src: 'Avirgan & Honey 1983, pp. 49–50; Roberts 2017, p. 156' },
  { kind: 'short', year: 'Mid-1978', title: 'Accusations at the border', text: 'Amin withdrew from public life and began accusing Tanzania of violating Uganda’s border.', src: 'Avirgan & Honey 1983, p. 51' },
  { kind: 'short', year: 'September 1978', title: 'Tanzania is caught unprepared', text: 'Tanzania’s leaders did not believe Amin would attack while his own country was unstable. Only an understrength battalion guarded the frontier. Warnings about unusual Ugandan patrols and reconnaissance flights went unanswered.', src: 'Seftel 2010, p. 220; Avirgan & Honey 1983, pp. 53–54' },
];

/* ---------------------------------------------------------------- how it started (contested) */
export const accounts = [
  {
    id: 'escalation', short: 'A border quarrel got out of hand',
    claim: 'A fight on 9 October 1978 in a bar on the Tanzanian side involved a Ugandan soldier. On hearing of it, Lieutenant Colonel Juma Butabika ordered his Suicide Battalion to attack Tanzania in reprisal, without first telling Amin, who went along with it to save face.',
    who: 'Several Uganda Army soldiers, interviewed decades later; commander Bernard Rwehururu said Butabika told Amin he was repelling a Tanzanian invasion.',
    weigh: 'Soldiers agreed on the date and Butabika’s role but disagreed on the details of the fight. Journalists Tony Avirgan and Martha Honey place a bar incident on 22 October instead. Researchers Andrew Mambo and Julian Schofield (2007) find this the most likely explanation: a local dispute escalated by one commander.',
    src: 'Mugabe 2015; Cooper & Fontanellaz 2015, p. 24; Avirgan & Honey 1983, pp. 57–58; Mambo & Schofield 2007, pp. 312–313',
  },
  {
    id: 'mutiny', short: 'Ugandan troops chased mutineers across the border',
    claim: 'Soldiers of a Ugandan battalion mutinied and fled into the Kagera Salient. Amin sent other battalions after them, and the pursuit became an invasion. About 200 mutineers are said to have taken refuge there.',
    who: 'Mostly non-Ugandan sources, including Ugandan diplomat Paul Etiang and a local oil company manager; political scientist Okon Eminue.',
    weigh: 'Versions disagree on which battalion mutinied (Simba, Chui or Suicide). Mambo and Schofield call it unlikely, because those battalions stayed loyal to Amin throughout the war.',
    src: 'Roberts 2017, pp. 156–157; Eminue 2010, p. 99; Mambo & Schofield 2007, pp. 312–313',
  },
  {
    id: 'diversion', short: 'Amin needed a distraction from trouble at home',
    claim: 'The invasion was a way out for a ruler facing a divided army and a failing economy.',
    who: 'Milton Obote, Amin’s rival in exile, wrote that it was “a desperate measure to extricate Amin from the consequences of the failure of his own plots against his own army.”',
    weigh: 'Obote was Amin’s bitter enemy, so his view is not neutral. But the army split and purges of 1977–78 (see Before the war) are documented independently.',
    src: 'Avirgan & Honey 1983, p. 52',
  },
  {
    id: 'preempt', short: 'A pre-emptive strike',
    claim: 'Rumours that Tanzania was about to invade led members of Uganda’s high command to call for striking first.',
    who: 'Jaffar Remo, Amin’s son, speaking in 2013.',
    weigh: 'A family member’s account, given long after the event. Tanzania was in fact unprepared for war in 1978.',
    src: 'Amin 2013; Seftel 2010, p. 220',
  },
  {
    id: 'sea', short: 'A grab for land and a route to the sea',
    claim: 'Amin’s real aim was to annex a large part of northern Tanzania, including the port of Tanga, to give landlocked Uganda access to the sea.',
    who: 'The Tanzanian military, after the war.',
    weigh: 'Ugandan journalist Faustin Mugabe found no evidence for this in Ugandan sources.',
    src: 'Mugabe 2016',
  },
];
export const accountsNote = { text: 'Other small incidents have also been named as the spark: cattle theft, local ethnic tensions and a fight between a Ugandan woman and a Tanzanian woman at a market. Ugandan sources also date the first major attack to 22 October, not 25 October.', src: 'Rice 2003, p. 11; Cooper & Fontanellaz 2015, p. 24' };

/* ---------------------------------------------------------------- places (lat, lon) for the map */
export const places: Record<string, { name: string; lat: number; lon: number; dx?: number; dy?: number; anchor?: 'start' | 'end' | 'middle' }> = {
  bukoba: { name: 'Bukoba', lat: -1.333, lon: 31.817, dx: 8, dy: 4 },
  kyaka: { name: 'Kyaka Bridge', lat: -1.2502, lon: 31.4196, dx: -8, dy: 14, anchor: 'end' },
  mutukula: { name: 'Mutukula', lat: -0.9997, lon: 31.4167, dx: -8, dy: -6, anchor: 'end' },
  minziro: { name: 'Minziro', lat: -1.1058, lon: 31.5161, dx: 8, dy: 10 },
  kalisizo: { name: 'Kalisizo', lat: -0.535, lon: 31.6225, dx: -8, dy: 4, anchor: 'end' },
  masaka: { name: 'Masaka', lat: -0.3411, lon: 31.7361, dx: 8, dy: 6 },
  mbarara: { name: 'Mbarara', lat: -0.6133, lon: 30.6583, dx: -8, dy: 4, anchor: 'end' },
  nakivale: { name: 'Lake Nakivale', lat: -0.78, lon: 30.888, dx: -8, dy: 14, anchor: 'end' },
  lukaya: { name: 'Lukaya', lat: -0.1508, lon: 31.8744, dx: 8, dy: 4 },
  sembabule: { name: 'Sembabule', lat: -0.08, lon: 31.46, dx: -8, dy: 4, anchor: 'end' },
  mpigi: { name: 'Mpigi', lat: 0.23, lon: 32.33, dx: -8, dy: -6, anchor: 'end' },
  entebbe: { name: 'Entebbe', lat: 0.05, lon: 32.46, dx: 8, dy: 12 },
  kampala: { name: 'Kampala', lat: 0.3136, lon: 32.5811, dx: 9, dy: -4 },
  bombo: { name: 'Bombo', lat: 0.5778, lon: 32.545, dx: -8, dy: -4, anchor: 'end' },
  jinja: { name: 'Jinja', lat: 0.4233, lon: 33.2039, dx: 8, dy: 4 },
  tororo: { name: 'Tororo', lat: 0.6928, lon: 34.1817, dx: -8, dy: -6, anchor: 'end' },
  lira: { name: 'Lira', lat: 2.2472, lon: 32.9, dx: 8, dy: 4 },
  karuma: { name: 'Karuma Falls', lat: 2.2342, lon: 32.2464, dx: -8, dy: 4, anchor: 'end' },
  bondo: { name: 'Bondo', lat: 2.7833, lon: 30.9667, dx: 8, dy: -4 },
  arua: { name: 'Arua', lat: 3.0353, lon: 30.9108, dx: -8, dy: 4, anchor: 'end' },
  mwanza: { name: 'Mwanza', lat: -2.517, lon: 32.9, dx: 8, dy: 4 },
};

/* ---------------------------------------------------------------- the campaign, step by step */
export const steps = [
  { id: 's1', date: '9 October 1978', phase: 'Uganda attacks', side: 'ug' as Side, title: 'The first shots', text: 'A Ugandan motorised detachment crossed into Tanzania and set two houses on fire. Tanzanian artillery hit back, destroying an armoured personnel carrier and a truck. That evening Radio Uganda claimed a Tanzanian invasion had been repulsed.', places: ['mutukula'], src: 'Avirgan & Honey 1983, p. 54' },
  { id: 's2', date: '18 October 1978', phase: 'Uganda attacks', side: 'ug' as Side, title: 'Bukoba is bombed', text: 'Ugandan MiG fighter jets bombed Bukoba, capital of what was then West Lake Region. The damage was small, but the blasts shattered windows and caused panic.', places: ['bukoba'], src: 'Avirgan & Honey 1983, p. 54' },
  { id: 's3', date: '25 October 1978', phase: 'Uganda attacks', side: 'ug' as Side, title: 'A first attack is pushed back', text: 'More than 2,000 Ugandan soldiers with tanks advanced from Mutukula. Tanzanian troops at the border fled, but Tanzanian artillery fired from 10 km away and the Ugandans withdrew across the border.', contested: 'Ugandan sources date this attack to 22 October.', places: ['mutukula'], src: 'Avirgan & Honey 1983, pp. 58–59; Cooper & Fontanellaz 2015, p. 24' },
  { id: 's4', date: '30 October – 1 November 1978', phase: 'Uganda attacks', side: 'ug' as Side, title: 'Uganda invades and claims Kagera', text: 'About 3,000 Ugandan troops under Chief of Staff Yusuf Gowon crossed by four routes and occupied the Kagera Salient up to the Kagera River and the Kyaka Bridge. Soldiers looted the area. About 1,500 civilians were shot dead and some 5,000 hid in the bush. On 1 November Radio Uganda declared the Kagera River the new border.', places: ['mutukula', 'minziro', 'kyaka'], salient: true, arrows: ['invade'], src: 'Avirgan & Honey 1983, pp. 61–62, 68; Rice 2003, p. 11' },
  { id: 's5', date: '2–3 November 1978', phase: 'Tanzania responds', side: 'tz' as Side, title: 'Nyerere declares war', text: 'Nyerere declared war on Uganda. “We have the reason, we have the resources, and we have the will to fight him,” he said on the radio. On 3 November Ugandan commanders blew up the Kyaka Bridge to stop a counter-attack.', places: ['kyaka'], salient: true, src: 'Kamazima 2004, p. 167; Moshiro 1990, p. 28; Avirgan & Honey 1983, p. 65' },
  { id: 's6', date: 'November 1978', phase: 'Tanzania responds', side: 'tz' as Side, title: 'A nation mobilises', text: 'In a few weeks Tanzania’s army grew from fewer than 40,000 to over 150,000, including about 40,000 militia, police, prison officers and national service members. The Southern Brigade travelled by rail and road from Songea. Mozambique’s President Samora Machel sent an 800-strong battalion.', places: ['kyaka', 'bukoba'], salient: true, src: 'Lupogo 2001, p. 83; Cooper & Fontanellaz 2015, p. 27; Avirgan & Honey 1983, pp. 63–67' },
  { id: 's7', date: '14 November 1978', phase: 'Tanzania responds', side: 'ug' as Side, title: 'A withdrawal that Tanzania called a lie', text: 'Sensing little support from other African states, Amin announced an unconditional withdrawal from Kagera. Tanzania called it a “complete lie”. The Organisation of African Unity (OAU) stayed neutral and claimed its mediation had worked.', places: ['kyaka'], salient: true, src: 'Roberts 2017, p. 160' },
  { id: 's8', date: '19 November 1978 – January 1979', phase: 'Tanzania responds', side: 'tz' as Side, title: 'Kagera is retaken', text: 'Tanzanian engineers built a pontoon bridge across the Kagera River on 19 November. On 23 November three brigades crossed. Mutukula on the Tanzanian side and Minziro were retaken on 4 December, and by early January all Ugandan troops had been driven out.', places: ['kyaka', 'mutukula', 'minziro'], arrows: ['retake'], src: 'Avirgan & Honey 1983, p. 68; Hooper 1999, p. 43; Lubega 2014a' },
  { id: 's9', date: '25 December 1978 – 22 January 1979', phase: 'Into Uganda', side: 'tz' as Side, title: 'Rockets, then Mutukula', text: 'Tanzania shelled the border for weeks with BM-21 rocket launchers, which terrified Ugandan troops. On 22 January its 208th Brigade took Mutukula in Uganda. Tanzanian soldiers destroyed the town and killed several civilians in revenge for Kagera. Nyerere, horrified, ordered his army not to harm civilians or property again.', places: ['mutukula'], arrows: ['retake'], src: 'Cooper & Fontanellaz 2015, pp. 28–29; Avirgan & Honey 1983, pp. 69–70' },
  { id: 's10', date: '13–25 February 1979', phase: 'Into Uganda', side: 'tz' as Side, title: 'Masaka and Mbarara fall', text: 'Nyerere decided to occupy southern Uganda after Amin refused to drop his claim and the OAU failed to condemn the invasion. Near Lake Nakivale an ambush killed 24 Tanzanian soldiers, Tanzania’s single largest loss of the war. Masaka fell on 24 February and Mbarara on 25 February, with Ugandan rebels led by Yoweri Museveni. Both towns were largely destroyed. The mass uprising against Amin that Obote had promised did not happen.', places: ['kalisizo', 'masaka', 'mbarara', 'nakivale'], arrows: ['retake', 'south'], src: 'Avirgan & Honey 1983, pp. 77–86' },
  { id: 's11', date: '10–11 March 1979', phase: 'Into Uganda', side: 'tz' as Side, title: 'The Battle of Lukaya', text: 'Libya’s leader Muammar Gaddafi flew in over 1,000 troops, with about 40 Palestinian (PLO) fighters. On 10 March a Ugandan–Libyan–Palestinian force pushed Tanzania’s 201st Brigade out of Lukaya. Next morning the 201st attacked from the front while the 208th, led by Brigadier Mwita Marwa, struck from behind. Over 400 enemy soldiers died, about 200 of them Libyan. It was the largest battle of the war, and the Uganda Army began to collapse.', places: ['lukaya', 'masaka', 'sembabule', 'tororo'], arrows: ['retake', 'south', 'lukaya'], src: 'Avirgan & Honey 1983, pp. 89–91; al-Salwadi 2017; Mzirai 1980, p. 67; Cooper & Fontanellaz 2015, p. 34' },
  { id: 's12', date: '24–26 March 1979', phase: 'Into Uganda', side: 'rebel' as Side, title: 'Moshi: a government in waiting', text: 'Nyerere paused the advance so Ugandans could organise their own government. At a conference in Moshi, Tanzania, exiles and rebels founded the Uganda National Liberation Front (UNLF), with Yusuf Lule as chairman. Their armed groups became the Uganda National Liberation Army, about 2,000 fighters. Nyerere persuaded Obote not to attend.', places: ['mpigi'], offMap: 'Moshi, Tanzania (east of this map)', arrows: ['retake', 'south', 'lukaya'], src: 'Avirgan & Honey 1983, pp. 96, 105–117; Cooper & Fontanellaz 2015, p. 28' },
  { id: 's13', date: '27 March – 7 April 1979', phase: 'The fall of Amin', side: 'tz' as Side, title: 'Libya’s threat, and Entebbe', text: 'Gaddafi gave Tanzania 24 hours to withdraw. A Libyan bomber sent against a fuel depot in Mwanza missed and hit a game reserve. On 7 April Tanzania’s 208th Brigade took Entebbe, cutting off Libyan reinforcements. Nyerere let the surviving Libyan troops leave quietly by air from Jinja.', places: ['mwanza', 'entebbe'], arrows: ['retake', 'south', 'lukaya', 'kampala'], src: 'Avirgan & Honey 1983, pp. 120–125; Pollack 2004, p. 372; Cooper & Fontanellaz 2015, p. 35' },
  { id: 's14', date: '10–13 April 1979', phase: 'The fall of Amin', side: 'tz' as Side, title: 'Kampala falls', text: 'Tanzanian troops entered Kampala on 10 April with little resistance; their biggest problem was a lack of city maps. On 11 April David Oyite-Ojok announced on Radio Uganda that Amin’s government was overthrown. Yusuf Lule was sworn in as president on 13 April. Amin fled, first to Libya and later to Saudi Arabia.', places: ['kampala', 'entebbe'], arrows: ['retake', 'south', 'lukaya', 'kampala'], src: 'Pollack 2004, p. 373; Avirgan & Honey 1983, pp. 146–147; Roberts 2017, p. 163' },
  { id: 's15', date: '22 April 1979', phase: 'The fall of Amin', side: 'tz' as Side, title: 'Jinja and the Owen Falls Dam', text: 'Tanzanian forces took Jinja and the Owen Falls Dam intact. The dam supplied all of Uganda’s electricity.', places: ['jinja'], arrows: ['retake', 'south', 'lukaya', 'kampala', 'east'], src: 'Winfrey 1979; Avirgan & Honey 1983, p. 155' },
  { id: 's16', date: 'May 1979', phase: 'The fall of Amin', side: 'tz' as Side, title: 'The push north', text: 'Amin’s loyalists tried to hold the north and were defeated at Bombo, Lira and Karuma Falls. The last battle came on 27 May near Bondo, and Arua was taken without a fight.', places: ['bombo', 'lira', 'karuma', 'bondo', 'arua'], arrows: ['retake', 'south', 'lukaya', 'kampala', 'east'], src: 'Avirgan & Honey 1983, pp. 180, 192–193; Cooper & Fontanellaz 2015, pp. 37, 39; Mzirai 1980, pp. 119–120' },
  { id: 's17', date: '3 June 1979', phase: 'The fall of Amin', side: 'tz' as Side, title: 'The war ends at the Sudan border', text: 'A Tanzanian brigade secured Uganda’s border with Sudan, ending the war. Between 30,000 and 45,000 Tanzanian troops were by then in Uganda.', places: ['arua'], border: true, arrows: ['retake', 'south', 'lukaya', 'kampala', 'east'], src: 'Avirgan & Honey 1983, pp. 195–196; Thom 1988, p. 63; Pollack 2004, p. 373' },
];
/** Simplified lines between places, drawn on the map. Not exact troop movements. */
export const arrows: Record<string, { side: Side; via: string[] }> = {
  invade: { side: 'ug', via: ['mutukula', 'kyaka'] },
  retake: { side: 'tz', via: ['kyaka', 'mutukula'] },
  south: { side: 'tz', via: ['mutukula', 'kalisizo', 'masaka'] },
  lukaya: { side: 'tz', via: ['masaka', 'lukaya'] },
  kampala: { side: 'tz', via: ['lukaya', 'mpigi', 'entebbe', 'kampala'] },
  east: { side: 'tz', via: ['kampala', 'jinja'] },
};

/* ---------------------------------------------------------------- longer timeline */
export const timeline = [
  { era: 'before', date: 'Before 1914', title: 'Colonial border agreed along 1° south', src: 'Darnton 1978a' },
  { era: 'before', date: '1971', title: 'Amin overthrows Obote; Nyerere gives Obote asylum', src: 'Roberts 2017, p. 155' },
  { era: 'before', date: '1972', title: 'Exiles’ invasion fails; Mogadishu Agreement; Ugandan Asians expelled', src: 'Roberts 2017, p. 155; Cooper & Fontanellaz 2015, pp. 6–7' },
  { era: 'before', date: '1977', title: 'East African Community collapses; split inside the Uganda Army', src: 'Roberts 2017, p. 155; Avirgan & Honey 1983, pp. 49–50' },
  { era: 'war', date: '9 Oct 1978', title: 'First Ugandan incursion into Tanzania', src: 'Avirgan & Honey 1983, p. 54' },
  { era: 'war', date: '30 Oct – 1 Nov 1978', title: 'Uganda occupies the Kagera Salient and declares it annexed', src: 'Avirgan & Honey 1983, pp. 61–62' },
  { era: 'war', date: '2 Nov 1978', title: 'Nyerere declares war', src: 'Kamazima 2004, p. 167' },
  { era: 'war', date: '23 Nov 1978', title: 'Tanzanian brigades cross the Kagera River', src: 'Avirgan & Honey 1983, p. 68' },
  { era: 'war', date: '22 Jan 1979', title: 'Tanzania takes Mutukula in Uganda', src: 'Cooper & Fontanellaz 2015, p. 29' },
  { era: 'war', date: '24–25 Feb 1979', title: 'Masaka and Mbarara fall', src: 'Avirgan & Honey 1983, p. 85' },
  { era: 'war', date: '10–11 Mar 1979', title: 'Battle of Lukaya, the largest of the war', src: 'Avirgan & Honey 1983, pp. 90–91' },
  { era: 'war', date: '24–26 Mar 1979', title: 'Moshi Conference founds the UNLF', src: 'Avirgan & Honey 1983, pp. 110–117' },
  { era: 'war', date: '7 Apr 1979', title: 'Entebbe taken', src: 'Avirgan & Honey 1983, pp. 121–123' },
  { era: 'war', date: '11 Apr 1979', title: 'Fall of Kampala announced; Amin’s rule ends', src: 'Avirgan & Honey 1983, p. 146' },
  { era: 'war', date: '3 Jun 1979', title: 'Sudan border secured; the war ends', src: 'Avirgan & Honey 1983, pp. 195–196' },
  { era: 'after', date: '20 Jun 1979', title: 'Lule removed as president; Godfrey Binaisa replaces him', src: 'Avirgan & Honey 1983, pp. 198–201' },
  { era: 'after', date: '26 Jul 1979', title: 'Nyerere visits the Kaboya Military Cemetery memorial in Kagera', src: 'Mmbando 1980, pp. 138–140' },
  { era: 'after', date: 'Dec 1980', title: 'Obote’s party wins disputed elections; Obote returns to power', src: 'Avirgan & Honey 1983, pp. 221, 226, 230' },
  { era: 'after', date: '1980–1981', title: 'Amin’s former soldiers invade from Zaire and Sudan; Museveni launches his rebellion (February 1981): the Ugandan Bush War', src: 'Cooper & Fontanellaz 2015, p. 39; Kasozi 1994, pp. 164–165' },
  { era: 'after', date: 'Oct 1981', title: 'The last Tanzanian occupation troops leave Uganda', src: 'Avirgan 1982' },
  { era: 'after', date: '1986', title: 'Museveni takes power in Uganda', src: 'Cooper & Fontanellaz 2015, p. 51' },
  { era: 'after', date: '1999–2001', title: 'Uganda and Tanzania negotiate a full re-marking of their border', src: 'Kamazima 2018, pp. 5–6' },
  { era: 'after', date: '2007', title: 'Uganda repays its war debt to Tanzania', src: 'Atuhaire 2007' },
];

/* ---------------------------------------------------------------- people */
export const people = [
  { name: 'Julius Nyerere', side: 'tz' as Side, role: 'President of Tanzania', text: 'Declared war, decided to carry it into Uganda, then paused so that Ugandans could form their own government. Later criticised the OAU for shielding African dictators.', src: 'Kamazima 2004, p. 167; Avirgan & Honey 1983, pp. 77–78, 96; Roberts 2017, p. 165' },
  { name: 'Edward Sokoine', side: 'tz' as Side, role: 'Prime Minister of Tanzania', text: 'Ordered regional commissioners to put all military and civilian resources behind the war effort.', src: 'Avirgan & Honey 1983, p. 64' },
  { name: 'Abdallah Twalipo', side: 'tz' as Side, role: 'Chief of the Tanzania People’s Defence Force (TPDF)', text: 'Told a doubtful Nyerere that the army could drive the Ugandans out. Nyerere told him to “get started”.', src: 'Avirgan & Honey 1983, p. 62' },
  { name: 'Tumainiel Kiwelu', side: 'tz' as Side, role: 'TPDF Chief of Staff', text: 'Took command of the troops gathered on the Kagera River for the counter-offensive.', src: 'Avirgan & Honey 1983, p. 67' },
  { name: 'David Musuguri', side: 'tz' as Side, role: 'Commander, TPDF 20th Division', text: 'Led the advance into Uganda, through Lukaya, Entebbe and on to Kampala.', src: 'Avirgan & Honey 1983, pp. 78–79, 121' },
  { name: 'Silas Mayunga', side: 'tz' as Side, role: 'Commander, TPDF “Task Force”', text: 'Led the semi-independent force that advanced through western and northern Uganda.', src: 'Avirgan & Honey 1983, p. 86' },
  { name: 'Mwita Marwa', side: 'tz' as Side, role: 'Brigadier, TPDF 208th Brigade', text: 'His brigade’s rapid march behind enemy lines turned the Battle of Lukaya.', src: 'Avirgan & Honey 1983, p. 91' },
  { name: 'Samora Machel', side: 'tz' as Side, role: 'President of Mozambique', text: 'Sent an 800-strong battalion, the only foreign troops to fight on Tanzania’s side.', src: 'Avirgan & Honey 1983, pp. 66–67' },
  { name: 'Idi Amin', side: 'ug' as Side, role: 'President of Uganda', text: 'His forces invaded Kagera and declared it annexed. Overthrown in April 1979, he fled to Libya and then Saudi Arabia.', src: 'Avirgan & Honey 1983, p. 62; Roberts 2017, p. 163' },
  { name: 'Yusuf Gowon', side: 'ug' as Side, role: 'Uganda Army Chief of Staff', text: 'Commanded the invasion of Kagera. Dismissed after Lukaya, he fled to Zaire.', src: 'Rice 2003, pp. 11–13' },
  { name: 'Juma Butabika', side: 'ug' as Side, role: 'Lieutenant Colonel, Uganda Army', text: 'Blamed by several Ugandan officers for starting the war (see How did it start?).', src: 'Mugabe 2015; Lubega 2014b' },
  { name: 'Isaac Maliyamungu', side: 'ug' as Side, role: 'Brigadier, Uganda Army', text: 'Launched failed probing attacks on Tanzanian positions outside Masaka on 23 February 1979.', src: 'Cooper & Fontanellaz 2015, p. 30' },
  { name: 'Muammar Gaddafi', side: 'ug' as Side, role: 'Leader of Libya', text: 'Amin’s ally. Sent about 4,500 troops over the course of the war; at least 600 were killed.', src: 'Pollack 2004, pp. 373–374' },
  { name: 'Milton Obote', side: 'rebel' as Side, role: 'Former president of Uganda, in exile', text: 'Called on Ugandans to revolt in January 1979. Stayed away from the Moshi Conference at Nyerere’s request; returned to power after the 1980 elections.', src: 'Africa Research Bulletin 1979a; Avirgan & Honey 1983, pp. 105, 221–230' },
  { name: 'Yoweri Museveni', side: 'rebel' as Side, role: 'Leader of FRONASA, a rebel group', text: 'His fighters joined the attack on Mbarara. He later led the Bush War and became president of Uganda in 1986.', src: 'Avirgan & Honey 1983, p. 85; Cooper & Fontanellaz 2015, p. 51' },
  { name: 'Yusuf Lule', side: 'rebel' as Side, role: 'Chairman of the UNLF; President of Uganda, April–June 1979', text: 'Chosen at Moshi as a compromise leader. Removed after 68 days in a dispute over his powers.', src: 'Avirgan & Honey 1983, pp. 116–117, 198–200' },
  { name: 'David Oyite-Ojok', side: 'rebel' as Side, role: 'Commander, Kikosi Maalum (pro-Obote rebels)', text: 'Announced the fall of Kampala on Radio Uganda on 11 April 1979.', src: 'Avirgan & Honey 1983, p. 146' },
  { name: 'Tony Avirgan and Martha Honey', side: 'other' as Side, role: 'Journalists', text: 'The only reporters allowed to travel with the Tanzanian army. Their 1983 book, War in Uganda, is a main source for this history.', src: 'Liganga 2014' },
];

/* ---------------------------------------------------------------- consequences */
export const consequences = [
  { id: 'tz', label: 'Tanzania', items: [
    { title: 'A heavy bill', text: 'Scholars estimate the war’s direct cost to Tanzania at US$500 million to US$1 billion. Nyerere said in January 1979 that it was costing about $1 million a day. Every ministry except Defence suspended its projects.', src: 'Francis 1994, p. 126; Ottaway 1979' },
    { title: 'Kagera devastated', text: 'About US$108 million worth of economic assets were destroyed in Kagera.', src: 'Francis 1994, p. 114' },
    { title: 'Paying alone', text: 'Tanzania received no financial help from other OAU members and paid for the war and the occupation that followed from its own funds. Food supplies and health care suffered. Uganda only repaid its war debt in 2007.', src: 'Atuhaire 2007; Macrae & Zwi 1994, pp. 38–39' },
    { title: 'Crime and veterans', text: 'Demobilised soldiers returned to poverty, and weapons smuggled home from Uganda fed a rise in crime and cattle raiding.', src: 'Fleisher 2003, pp. 83–88' },
    { title: 'A border to rebuild', text: 'Cross-border markets closed and normal trade with Uganda did not resume until the 1990s. Border posts had been removed in the war; a full re-marking was agreed only in 2001.', src: 'Kamazima 2004, pp. 176–177; Kamazima 2018, pp. 5–6' },
  ] },
  { id: 'ug', label: 'Uganda', items: [
    { title: 'Economic damage', text: 'Prices and inflation soared. Troop movements disrupted planting, raising the price of staples such as bananas, sweet potatoes and cassava, with famine in some regions. At least 100,000 Ugandans were made homeless.', src: 'Avirgan & Honey 1983, p. 203; Southall 1980, pp. 629–630' },
    { title: 'Disorder', text: 'Armed bandits known as “kondos” robbed and looted, and political assassinations were common in Kampala until 1981.', src: 'Avirgan & Honey 1983, pp. 208–209' },
    { title: 'Revenge killings', text: 'Retreating Amin loyalists killed civilians; in turn, civilians and some rebel units attacked communities associated with Amin’s regime, especially in the West Nile region.', src: 'Decker 2014, pp. 155–158, 166–168; Otunnu 2017, p. 45' },
    { title: 'Political turmoil', text: 'Lule was removed after 68 days. Godfrey Binaisa followed, then disputed elections returned Obote in 1980. Remnants of Amin’s army invaded from Zaire and Sudan, and the Bush War began. Museveni took power in 1986.', src: 'Avirgan & Honey 1983, pp. 198–230; Cooper & Fontanellaz 2015, pp. 39, 51' },
  ] },
  { id: 'africa', label: 'Africa', items: [
    { title: 'A precedent', text: 'No foreign army had ever overthrown a head of state in post-colonial Africa, and the OAU strongly discouraged it. Sudan’s President Gaafar Nimeiry called it a “serious precedent”, since the OAU charter prohibits interference in other countries’ internal affairs.', src: 'May & Furley 2017; Roberts 2017, p. 164' },
    { title: 'Nyerere’s answer', text: 'Nyerere accused the OAU of shielding Black African leaders from criticism, noting that Amin’s regime had killed more people than the white-minority governments of southern Africa.', src: 'Roberts 2017, p. 165' },
    { title: 'A blow to Libya', text: 'The defeat of Libyan troops was a serious setback for Gaddafi’s foreign policy.', src: 'Ronen 1992, p. 183' },
  ] },
];

/** Human cost. Figures vary between sources; each row says who counted. */
export const losses = [
  { group: 'Tanzanian soldiers', figure: '373 died', note: 'Only 96 were killed in fighting. A separate source records 435 soldiers buried at the Kaboya Military Cemetery in Kagera.', src: 'Avirgan & Honey 1983, p. 196; Mmbando 1980, p. 137', contested: true },
  { group: 'Tanzanian civilians', figure: 'About 1,500 killed', note: 'Killed by the Uganda Army in Kagera.', src: 'Avirgan & Honey 1983, p. 196' },
  { group: 'Uganda Army', figure: 'About 1,000 killed', note: 'About 3,000 were taken prisoner.', src: 'Avirgan & Honey 1983, p. 196; Mugabe 2016' },
  { group: 'Ugandan rebels', figure: 'About 150 died', note: 'Most drowned when a boat capsized on Lake Victoria.', src: 'Avirgan & Honey 1983, p. 196' },
  { group: 'Libyan soldiers', figure: 'At least 600 killed', note: 'About 1,800 wounded; 59 taken prisoner and later released.', src: 'Pollack 2004, p. 373; Avirgan & Honey 1983, p. 196' },
  { group: 'Palestinian (PLO) fighters', figure: '12 to 200', note: 'The PLO admitted losing 12; Tanzanian officers claimed 200.', src: 'al-Salwadi 2017; Honey & Ottaway 1979', contested: true },
  { group: 'Ugandan civilians', figure: 'About 500 to many thousands', note: 'Avirgan and Honey estimate about 500 killed by all sides. Others report far more, including thousands murdered by retreating Amin loyalists in March and April 1979.', src: 'Avirgan & Honey 1983, p. 196; Kasozi 1994, p. 126; Singh 2012, pp. 118–119', contested: true },
];

/* ---------------------------------------------------------------- interpretations */
export const whyWon = [
  { who: 'Ronald Aminzade, sociologist', view: 'Tanzania framed the war as a threat to the nation, which mobilised a popular militia that fought well. Uganda fought a “nonideological territorial war” with demoralised troops.', src: 'Aminzade 2013, p. 200' },
  { who: 'Godwin Matatu, journalist (1979)', view: 'The Uganda Army’s low morale and reliance on vehicles and roads left it exposed to Tanzanian infantry, who moved on foot.', src: 'Matatu 1979, p. 12' },
  { who: 'Anne Abaho, journalist', view: 'Four factors: tensions and incompetence in the Uganda Army, Tanzania’s rocket launchers, poor military intelligence, and weak coordination with Libya.', src: 'Abaho 2009' },
  { who: 'William Thom, military analyst', view: 'Praised the Tanzanian army’s ability to move and supply its forces over long distances.', src: 'Thom 1988, p. 55' },
  { who: 'Some Western analysts (1979)', view: 'Tanzania won mainly because the Uganda Army collapsed.', src: 'Lamb 1979' },
];
export const justWar = {
  intro: 'Was Tanzania’s war a humanitarian intervention to remove a brutal dictator, an act of self-defence, or something else? Scholars still disagree.',
  views: [
    { label: 'Tanzania’s own case', text: 'Tanzania pointed to Amin’s atrocities and to Ugandans celebrating his fall, but did not justify the war on humanitarian grounds. It argued it had acted in self-defence after Uganda’s attack and Libya’s intervention.', src: 'Wheeler 2000, pp. 126–127' },
    { label: 'A justified intervention', text: 'Political scientist Daniel Acheson-Brown, using Michael Walzer’s just war theory, concluded the invasion was justified on humanitarian grounds, while noting serious Tanzanian violations, such as the destruction of Mutukula.', src: 'Acheson-Brown 2001, p. 10' },
    { label: 'Humanitarian, but not mainly', text: 'Other writers argue that even if humanitarian concerns played a part, Tanzania invaded Uganda largely for other reasons.', src: 'Chesterman 2002, pp. 78–79' },
  ],
};

/* ---------------------------------------------------------------- primary sources to analyse */
export const sourcesToRead = [
  { quote: 'We have the reason, we have the resources, and we have the will to fight him.', who: 'Julius Nyerere, radio broadcast, November 1978', ask: 'Who was Nyerere speaking to, and what was he trying to achieve?', src: 'Moshiro 1990, p. 28' },
  { quote: 'In war propaganda we were not good. It’s important to inform the population or else they become terrorised. I realise now that the people must be told more.', who: 'Julius Nyerere, reflecting after the war', ask: 'What does this suggest about how Tanzanians got their news during the war?', src: 'Avirgan & Honey 1983, p. 71' },
  { quote: 'Had Amin not invaded the Kagera Salient in Tanzania he probably would still be ruling Uganda.', who: 'Benoni Turyahikayo-Rugyema, historian, 1998', ask: 'Is this a fact or a judgement? What evidence would you need to test it?', src: 'Kamazima 2004, p. 183' },
];
export const media = { text: 'Both sides fought a “radio war”. Radio Uganda spread invented stories, for example that a Tanzanian unit had been wiped out by crocodiles. Tanzania’s government restricted news so tightly that many people listened to the BBC, Voice of America and even Radio Uganda to find out what was happening. A Ugandan exile, Sam Odaka, hosted a daily programme on Radio Tanzania aimed at lowering the morale of Amin’s soldiers.', src: 'Avirgan & Honey 1983, pp. 67, 71; Mugabe 2016b' };
export const memory = { text: 'Tanzanian soldiers who died are buried at the Kaboya Military Cemetery in Muleba District, Kagera, under a white monument bearing their names; another monument stands in Arusha. In Uganda, 11 April was celebrated as “Liberation Day” until 1986. Few books have been written about the war. They include Baldwin Mzirai’s Kuzama kwa Idi Amin (1980) and Henry Muhanika’s Utenzi wa vita vya Kagera na anguko la Idi Amin Dada (1981), a poem in the classical Swahili utenzi form.', src: 'Mmbando 1980, pp. 137, 144; Onyango-Obbo 2012; Roberts 2017, p. 154; Harneit-Sievers 2002, p. 276' };

/* ---------------------------------------------------------------- quiz */
export const quiz = [
  { q: 'What is the war called in Tanzania?', options: ['The Kagera War (Vita vya Kagera)', 'The 1979 Liberation War', 'The Lake Victoria War', 'The Second Ugandan War'], answer: 0, why: 'Tanzanians call it the Kagera War, after the region Uganda invaded. In Uganda it is remembered as the 1979 Liberation War.', level: 'Recall', section: 'opening' },
  { q: 'What did Uganda claim when it invaded in 1978?', options: ['The port of Tanga', 'The land between the border at 1° south and the Kagera River', 'The city of Mwanza', 'All of Lake Victoria'], answer: 1, why: 'Uganda claimed the Kagera Salient, about 1,900 km², arguing the river made a more logical border. A later Tanzanian claim that Amin wanted Tanga has no support in Ugandan sources.', level: 'Recall', section: 'before' },
  { q: 'Which country sent troops to fight for Amin?', options: ['Mozambique', 'Kenya', 'Libya', 'Zambia'], answer: 2, why: 'Libya sent about 4,500 troops over the course of the war. Mozambique sent a battalion to help Tanzania.', level: 'Recall', section: 'people' },
  { q: 'Which was the largest battle of the war?', options: ['Mutukula', 'Lukaya', 'Entebbe', 'Karuma Falls'], answer: 1, why: 'At Lukaya, on 10–11 March 1979, Tanzanian brigades defeated a Ugandan–Libyan–Palestinian force. After it, the Uganda Army began to collapse.', level: 'Recall', section: 'campaign' },
  { q: 'What was created at the Moshi Conference in March 1979?', options: ['The Organisation of African Unity', 'The East African Community', 'The Uganda National Liberation Front', 'The National Resistance Movement'], answer: 2, why: 'Ugandan exiles and rebels founded the UNLF, which formed Uganda’s government after Amin fell.', level: 'Recall', section: 'campaign' },
  { q: 'Why do historians still disagree about how the war started?', options: ['There are no records of the war at all', 'Several conflicting accounts exist, many told by people involved, and the evidence does not settle which is right', 'All sources agree Tanzania attacked first', 'The war was never officially declared'], answer: 1, why: 'Ugandan soldiers, diplomats, Obote, Amin’s son and the Tanzanian military all give different explanations, each with its own interests. Good history weighs who is speaking and what evidence supports them.', level: 'Analysis', section: 'start' },
  { q: 'Why did the war worry many African leaders?', options: ['A foreign army had overthrown a head of state, challenging the OAU’s rule of non-interference', 'The OAU had sent troops to Uganda', 'It was fought by European armies', 'It ended the East African Community'], answer: 0, why: 'It was the first time in post-colonial Africa that a foreign army removed a head of state. Sudan’s president called it a “serious precedent”.', level: 'Analysis', section: 'consequences' },
  { q: 'Which statement about the war’s cost to Tanzania is supported by the sources?', options: ['The OAU paid for most of it', 'It cost very little because it was short', 'Estimates of the direct cost range from US$500 million to US$1 billion, and Tanzania paid alone', 'Uganda paid Tanzania back in 1980'], answer: 2, why: 'Tanzania received no financial help from other OAU members. Uganda repaid its war debt only in 2007.', level: 'Analysis', section: 'consequences' },
];

/* ---------------------------------------------------------------- classroom */
export const discussion = {
  secondary: [
    'At first Nyerere fought only to defend Tanzanian territory. Why did he decide to go into Uganda?',
    'Choose five turning points from the timeline. Explain why each one changed the course of the war.',
    'How did radio shape what people believed during the war? Use the Media box to explain.',
    'Look at the human cost table. Why might different sources give different numbers?',
  ],
  university: [
    'Was Tanzania’s invasion of Uganda humanitarian intervention, self-defence, or both? Use Wheeler (2000), Chesterman (2002) and Acheson-Brown (2001).',
    'Evaluate the competing explanations for the outbreak of the war. What kinds of primary sources would settle the question?',
    'Did the war weaken or reinforce the OAU’s principle of non-interference? Compare it with Article 4(h) of the African Union’s Constitutive Act (2000).',
    'Historians have paid little attention to this war. Why might that be, and whose perspectives are missing from the sources?',
  ],
};

/* ---------------------------------------------------------------- bibliography (keys used in `src`) */
export const bibliography: { key: string; ref: string; url?: string }[] = [
  { key: 'Abaho 2009', ref: 'Abaho, Anne (10 April 2009). “How Iddi Amin era’s ended”. New Vision.' },
  { key: 'Acheson-Brown 2001', ref: 'Acheson-Brown, Daniel G. (2001). “The Tanzanian Invasion of Uganda: A Just War?” International Third World Studies Journal and Review, 12: 1–11.' },
  { key: 'Africa Research Bulletin 1979a', ref: '“Alarm in Uganda”. Africa Research Bulletin, January 1979, p. 5119.' },
  { key: 'al-Salwadi 2017', ref: 'al-Salwadi, Janan Osama (27 February 2017). “Fatah’s mission in Uganda” (in Arabic). Al Akhbar (Lebanon).' },
  { key: 'Amin 2013', ref: 'Amin, Jaffar (13 April 2013). “Idi Amin’s son relives his father’s years at the helm”. Daily Monitor.' },
  { key: 'Aminzade 2013', ref: 'Aminzade, Ronald (2013). Race, Nation, and Citizenship in Postcolonial Africa: The Case of Tanzania. Cambridge University Press.' },
  { key: 'Atuhaire 2007', ref: 'Atuhaire, Alex B. (11 April 2007). “Uganda: Country Pays Tanzania Shs120 Billion Amin War Debt”. allAfrica.com.' },
  { key: 'Avirgan 1982', ref: 'Avirgan, Tony (3 May 1982). “Amin’s army finally defeated”. United Press International.' },
  { key: 'Avirgan & Honey 1983', ref: 'Avirgan, Tony; Honey, Martha (1983). War in Uganda: The Legacy of Idi Amin. Dar es Salaam: Tanzania Publishing House.' },
  { key: 'Chesterman 2002', ref: 'Chesterman, Simon (2002). Just War or Just Peace? Humanitarian Intervention and International Law. Oxford University Press.' },
  { key: 'Cooper & Fontanellaz 2015', ref: 'Cooper, Tom; Fontanellaz, Adrien (2015). Wars and Insurgencies of Uganda 1971–1994. Solihull: Helion & Company.' },
  { key: 'Darnton 1978a', ref: 'Darnton, John (7 November 1978). “Mediation is Begun in Tanzanian War”. The New York Times, p. 5.' },
  { key: 'Decker 2014', ref: 'Decker, Alicia C. (2014). In Idi Amin’s Shadow: Women, Gender, and Militarism in Uganda. Ohio University Press.' },
  { key: 'Eminue 2010', ref: 'Eminue, Okon (2010). “Conflict development in the African region”. In Bassey & Oshita (eds), Governance and Border Security in Africa. Lagos: African Books Collective.' },
  { key: 'Fleisher 2003', ref: 'Fleisher, Michael L. (2003). Kuria Cattle Raiders: Violence and Vigilantism on the Tanzania/Kenya Frontier. University of Michigan Press.' },
  { key: 'Francis 1994', ref: 'Francis, Joyce L. (1994). War as a Social Trap: The Case of Tanzania (PhD thesis). American University.' },
  { key: 'Harneit-Sievers 2002', ref: 'Harneit-Sievers, Axel, ed. (2002). A Place in the World: New Local Historiographies from Africa and South Asia. Leiden: Brill.' },
  { key: 'Honey & Ottaway 1979', ref: 'Honey, Martha; Ottaway, David B. (28 May 1979). “Foreigners Aided Amin”. The Washington Post.' },
  { key: 'Hooper 1999', ref: 'Hooper, Edward (1999). The River: A Journey Back to the Source of HIV and AIDS. London: Allen Lane.' },
  { key: 'Kamazima 2004', ref: 'Kamazima, Switbert Rwechungura (2004). Borders, Boundaries, Peoples, and States: A Comparative Analysis of Post-independence Tanzania–Uganda Border Regions (PhD thesis). University of Minnesota.' },
  { key: 'Kamazima 2018', ref: 'Kamazima, Switbert R. (2018). “Fifty years of the Tanzania–Uganda 1°00′S terrestrial border peace mediation”. International Journal of Advanced Scientific Research and Management, 3 (8).' },
  { key: 'Kasozi 1994', ref: 'Kasozi, A.B.K. (1994). Social Origins of Violence in Uganda, 1964–1985. McGill-Queen’s University Press.' },
  { key: 'Lamb 1979', ref: 'Lamb, David (11 May 1979). “Tanzania Keeps Strong Voice in Uganda”. The Los Angeles Times, p. D1.' },
  { key: 'Liganga 2014', ref: 'Liganga, Lucas (15 October 2014). “Remembering Uganda War: The start, cost, development and philosophy”. The Citizen.' },
  { key: 'Lubega 2014a', ref: 'Lubega, Henry (26 April 2014). “Revisiting the Tanzania–Uganda war that toppled Amin”. Daily Monitor.' },
  { key: 'Lubega 2014b', ref: 'Lubega, Henry (30 May 2014). “Amin’s former top soldier reveals why TPDF won”. The Citizen.' },
  { key: 'Lupogo 2001', ref: 'Lupogo, Herman (2001). “Tanzania: Civil–military Relations and Political Stability”. African Security Review, 10 (1): 75–86.' },
  { key: 'Macrae & Zwi 1994', ref: 'Macrae, Joanna; Zwi, Anthony, eds (1994). War and Hunger: Rethinking International Responses to Complex Emergencies. London: Zed Books.' },
  { key: 'Mambo & Schofield 2007', ref: 'Mambo, Andrew; Schofield, Julian (2007). “Military Diversion in the 1978 Uganda–Tanzania War”. Journal of Political and Military Sociology, 35 (2): 299–321.' },
  { key: 'Matatu 1979', ref: 'Matatu, Gordon (May 1979). “The End of Uganda’s Nightmare”. Africa, No. 93, pp. 10–16.' },
  { key: 'May & Furley 2017', ref: 'May, Roy; Furley, Oliver (2017). African Interventionist States. Routledge.' },
  { key: 'Mmbando 1980', ref: 'Mmbando, S. I. (1980). The Tanzania–Uganda War in Pictures. Dar es Salaam: Longman Tanzania.' },
  { key: 'Moshiro 1990', ref: 'Moshiro, G. (1990). “The Role of Radio Tanzania Dar es Salaam in Mobilising the Masses: A Critique”. Africa Media Review, 4 (3): 18–35.' },
  { key: 'Mugabe 2015', ref: 'Mugabe, Faustin (20 December 2015). “How bar fight sparked the 1979 Uganda–Tanzania war”. Daily Monitor.' },
  { key: 'Mugabe 2016', ref: 'Mugabe, Faustin (22 November 2016). “When Brig Gwanga was taken prisoner of war by Tanzanians”. Daily Monitor.' },
  { key: 'Mugabe 2016b', ref: 'Mugabe, Faustin (17 April 2016). “Uganda annexes Tanzanian territory after Kagera Bridge victory”. Daily Monitor.' },
  { key: 'Mzirai 1980', ref: 'Mzirai, Baldwin (1980). Kuzama kwa Idi Amin (in Swahili). Dar es Salaam: Publicity International.' },
  { key: 'Onyango-Obbo 2012', ref: 'Onyango-Obbo, Charles (4 August 2012). “Behind Museveni’s political kissing and makeup”. The Independent (Kampala).' },
  { key: 'Ottaway 1979', ref: 'Ottaway, David B. (16 January 1979). “Tanzanian Economy Hurt By Conflict With Uganda”. The Washington Post, p. A14.' },
  { key: 'Otunnu 2017', ref: 'Otunnu, Ogenga (2017). Crisis of Legitimacy and Political Violence in Uganda, 1979 to 2016. Palgrave Macmillan.' },
  { key: 'Pollack 2004', ref: 'Pollack, Kenneth M. (2004). Arabs at War: Military Effectiveness, 1948–1991. University of Nebraska Press.' },
  { key: 'Rice 2003', ref: 'Rice, Andrew (20 August 2003). “The General”. Institute of Current World Affairs Letters.' },
  { key: 'Roberts 2017', ref: 'Roberts, George (2017). “The Uganda–Tanzania War, the fall of Idi Amin, and the failure of African diplomacy, 1978–1979”. In Anderson & Rolandsen (eds), Politics and Violence in Eastern Africa. London: Routledge, pp. 154–171.' },
  { key: 'Ronen 1992', ref: 'Ronen, Yehudit (1992). “Libya’s Intervention in Amin’s Uganda: A Broken Spearhead”. Asian and African Studies, 26 (2): 173–183.' },
  { key: 'Seftel 2010', ref: 'Seftel, Adam, ed. (2010). Uganda: The Bloodstained Pearl of Africa and Its Struggle for Peace. From the Pages of Drum. Kampala: Fountain Publishers.' },
  { key: 'Singh 2012', ref: 'Singh, Madanjeet (2012). Culture of the Sepulchre: Idi Amin’s Monster Regime. New Delhi: Penguin Books India.' },
  { key: 'Southall 1980', ref: 'Southall, Aidan (1980). “Social Disorganisation in Uganda: Before, during, and after Amin”. The Journal of Modern African Studies, 18 (4): 627–656.' },
  { key: 'Thom 1988', ref: 'Thom, William G. (1988). “Judging Africa’s Military Capabilities”. Journal of Third World Studies, 5 (1): 52–65.' },
  { key: 'Wheeler 2000', ref: 'Wheeler, Nicholas J. (2000). Saving Strangers: Humanitarian Intervention in International Society. Oxford University Press.' },
  { key: 'Winfrey 1979', ref: 'Winfrey, Carey (23 April 1979). “Uganda’s 2d City, Reputed Stronghold of Amin, Falls”. The New York Times, p. 1.' },
];
