/**
 * The stories in African Intelligence: Learn, as shown on the Africa map at /learn.
 * `status: 'live'` stories link to their pages; `soon` stories are being made and show as "Coming soon";
 * `idea` stories are shown as possibilities only (no promises).
 * `pinAt` [lon, lat] moves only the map pin, when the real place would sit on top of another story's pin or label.
 * lat/lon place the pin; `area` is a rough circle (degrees) marking where the story happens.
 * `iso` is the country (ISO 3166 alpha-3). Stories in Tanzania (TZA) are grouped on the Africa map; tapping the group zooms in.
 */
export type Story = {
  slug: string; status: 'live' | 'soon' | 'idea';
  title: string; titleSw: string; years: string; place: string;
  lat: number; lon: number; area?: number; pinAt?: [number, number];
  summary: string; minutes?: number; does?: string[]; href?: string; deeper?: string;
  iso: string; country: string; tags?: string[];
};

export const stories: Story[] = [
  {
    slug: 'nyerere-dam', status: 'live', title: 'The dam in the gorge', titleSw: 'Bwawa korongoni', years: '1928–today', place: 'Rufiji River, Tanzania',
    lat: -7.8, lon: 37.85, area: 0.6, iso: 'TZA', country: 'Tanzania', minutes: 7, tags: ['3D'],
    summary: 'The Julius Nyerere Hydropower Station: a narrow gorge on the Rufiji, an idea nearly a century old, and nine turbines. Raise the wall, fill the lake and switch on the power.',
    does: ['Guess where to build the dam, then raise the wall', 'Fill the lake up the valley', 'Switch on nine turbines and watch the megawatts climb'],
    href: '/learn/nyerere-dam', deeper: '/learn/nyerere-dam/go-deeper',
  },
  {
    slug: 'two-railways', status: 'live', title: 'Two railways: the old line and the new', titleSw: 'Reli mbili: ya zamani na mpya', years: '1905–today', place: 'Dar es Salaam to the lakes',
    lat: -6.4, lon: 36.4, area: 3, iso: 'TZA', country: 'Tanzania', minutes: 9, tags: ['3D'],
    summary: 'A caravan road, a German railway that took nine years to reach Lake Tanganyika, and a new electric line on a wider track. Guess, load a freight train and drive it to Dodoma.',
    does: ['Guess which way the first railway went, then lay it yourself', 'Load one freight train and see how many lorries it replaces', 'Drive the new line from Dar es Salaam to Dodoma'],
    href: '/learn/two-railways', deeper: '/learn/two-railways/go-deeper',
  },
  {
    slug: 'kagera-war', status: 'live', title: 'The Kagera War', titleSw: 'Vita vya Kagera', years: '1978–1979', place: 'Kagera, north-west Tanzania',
    iso: 'TZA', country: 'Tanzania', lat: -1.25, lon: 31.42, area: 0.9,
    summary: 'How a border invasion by Idi Amin’s Uganda led to his fall, and changed East Africa.',
    does: ['Drag the border to the river', 'Tune in to both sides’ radio', 'Move a brigade into place at Lukaya'],
    href: '/learn/kagera-war', deeper: '/learn/kagera-war/go-deeper',
  },
  {
    slug: 'maji-maji-war', status: 'live', title: 'The Maji Maji War', titleSw: 'Vita vya Maji Maji', years: '1905–1907', place: 'Southern Tanzania',
    iso: 'TZA', country: 'Tanzania', lat: -8.6, lon: 37.6, area: 2.0,
    summary: 'Forced cotton, a sacred water, and a war against German rule that Tanzania still remembers.',
    does: ['Mix the maji', 'Uproot the cotton', 'See what scorched earth did'],
    href: '/learn/maji-maji-war', deeper: '/learn/maji-maji-war/go-deeper',
  },
  {
    slug: 'arusha-declaration', status: 'live', title: 'The Arusha Declaration', titleSw: 'Azimio la Arusha', years: '1967', place: 'Arusha, northern Tanzania',
    iso: 'TZA', country: 'Tanzania', lat: -3.3869, lon: 36.683, area: 0.7,
    summary: 'One speech, one big idea: that a poor country could build itself through its people. Ujamaa, self-reliance and what followed.',
    does: ['Choose: money or people?', 'Test the Leadership Code', 'Move the villages, 1973–1976'],
    href: '/learn/arusha-declaration', deeper: '/learn/arusha-declaration/go-deeper',
  },
  {
    slug: 'union', status: 'live', title: 'The Union of Tanganyika and Zanzibar', titleSw: 'Muungano wa Tanganyika na Zanzibar', years: '1964', place: 'Zanzibar and Dar es Salaam',
    iso: 'TZA', country: 'Tanzania', lat: -6.1659, lon: 39.2026, area: 0.6,
    minutes: 7,
    summary: 'A revolution, the Cold War and two leaders: how two countries became one, and why the terms are still debated.',
    does: ['Compare votes and seats, 1963', 'Hand the 11 Union matters to the Union', 'Build the name and the flag'],
    href: '/learn/union-of-tanganyika-and-zanzibar', deeper: '/learn/union-of-tanganyika-and-zanzibar/go-deeper',
  },
  {
    slug: 'liberation', status: 'live', title: 'Dar es Salaam, capital of African liberation', titleSw: 'Dar es Salaam, makao ya ukombozi wa Afrika', years: '1961–1994', place: 'Dar es Salaam and Morogoro',
    iso: 'TZA', country: 'Tanzania', lat: -7.6, lon: 38.4, area: 0.5, minutes: 7,
    summary: 'How a young, poor country made its capital a home for Africa’s freedom movements, and what it cost.',
    does: ['Match each movement to its country', 'Lay the TAZARA railway, 1970–1975', 'Watch southern Africa become free, 1975–1994'],
    href: '/learn/dar-es-salaam-capital-of-liberation', deeper: '/learn/dar-es-salaam-capital-of-liberation/go-deeper',
  },
  {
    slug: 'adwa', status: 'live', title: 'The Battle of Adwa', titleSw: 'Vita vya Adwa', years: '1896', place: 'Adwa, Ethiopia',
    lat: 14.163, lon: 38.896, iso: 'ETH', country: 'Ethiopia', minutes: 7, tags: ['3D'],
    summary: 'The day an African army defeated a European invasion and kept its country free. Fly over the real mountains of Tigray in 3D.',
    does: ['Compare the two versions of Article 17', 'Gather Menelik’s army from every province', 'Follow the Italian night march in 3D'],
    href: '/learn/battle-of-adwa', deeper: '/learn/battle-of-adwa/go-deeper',
  },
  {
    slug: 'great-zimbabwe', status: 'live', title: 'Great Zimbabwe', titleSw: 'Zimbabwe Kuu', years: '1000–1600', place: 'Masvingo, Zimbabwe',
    lat: -20.27, lon: 30.93, iso: 'ZWE', country: 'Zimbabwe', minutes: 7, tags: ['3D'],
    summary: 'A city of stone on a granite hill, gold for the Indian Ocean, and the colonial fight over who built it. Fly over the real ruins in 3D.',
    does: ['Take gold and ivory down the Save to Sofala', 'Compare two readings of the stone walls', 'Test the colonial myths about who built it'],
    href: '/learn/great-zimbabwe', deeper: '/learn/great-zimbabwe/go-deeper',
  },
  {
    slug: 'mali-empire', status: 'live', title: 'Mansa Musa and the Mali Empire', titleSw: 'Mansa Musa na Dola ya Mali', years: '1324', place: 'Timbuktu, Mali',
    lat: 16.77, lon: -3.0, iso: 'MLI', country: 'Mali', minutes: 7, tags: ['3D'],
    summary: 'Gold, salt, a pilgrimage across the Sahara and a city of scholars. Follow Mansa Musa’s caravan from Mali to Cairo and Mecca in 3D.',
    does: ['Move the salt and gold caravans', 'Test the chroniclers’ claims about Musa’s gold', 'Cross the Sahara with the caravan in 3D'],
    href: '/learn/mansa-musa', deeper: '/learn/mansa-musa/go-deeper',
  },
  // coming soon
  {
    slug: 'ghana-independence', status: 'live', title: 'Ghana: the road to independence', titleSw: 'Ghana: njia ya uhuru', years: '1946–1957', place: 'Accra, Ghana',
    lat: 5.55, lon: -0.2, iso: 'GHA', country: 'Ghana', minutes: 8, tags: ['3D'],
    summary: 'Veterans shot on the road to the castle, a party for the masses, and a midnight that changed Africa. Fly over the real Accra in 3D.',
    does: ['See why veterans, farmers and townspeople were angry in 1948', 'Follow Nkrumah from James Fort prison to government', 'Read the meaning of Ghana’s flag at midnight'],
    href: '/learn/ghana-independence', deeper: '/learn/ghana-independence/go-deeper',
  },
  {
    slug: 'kenya-mau-mau', status: 'soon', title: 'Mau Mau and Kenya’s independence', titleSw: 'Mau Mau na uhuru wa Kenya', years: '1952–1963', place: 'Central Kenya',
    lat: -0.42, lon: 36.95, iso: 'KEN', country: 'Kenya',
    summary: 'The Mau Mau war against British rule, the long state of emergency, and the road to Kenya’s independence in 1963.',
  },
  {
    slug: 'end-of-apartheid', status: 'soon', title: 'The end of apartheid', titleSw: 'Mwisho wa ubaguzi wa rangi', years: '1990–1994', place: 'South Africa',
    lat: -26.2, lon: 28.05, iso: 'ZAF', country: 'South Africa',
    summary: 'From Nelson Mandela’s release in 1990 to South Africa’s first election open to all its people in 1994.',
  },
  {
    slug: 'aksum', status: 'soon', title: 'The Kingdom of Aksum', titleSw: 'Ufalme wa Aksum', years: 'c. 100–940', place: 'Aksum, Ethiopia',
    lat: 14.13, lon: 38.72, pinAt: [35.9, 10.4], iso: 'ETH', country: 'Ethiopia',
    summary: 'A trading kingdom of northern Ethiopia: its giant stone stelae, its own coins and its trade across the Red Sea.',
  },
  {
    slug: 'kingdom-of-benin', status: 'soon', title: 'The Kingdom of Benin', titleSw: 'Ufalme wa Benin', years: 'to 1897', place: 'Benin City, Nigeria',
    lat: 6.34, lon: 5.63, pinAt: [6.2, 9.0], iso: 'NGA', country: 'Nigeria',
    summary: 'Benin City and its great earth walls, its brass plaques, and the British attack of 1897 that carried them away.',
  },
];
