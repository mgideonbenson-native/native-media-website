/**
 * The stories in African Intelligence: Learn, as shown on the Africa map at /learn.
 * `status: 'live'` stories link to their pages; `idea` stories are shown as possibilities only (no promises).
 * lat/lon place the pin; `area` is a rough circle (degrees) marking where the story happens.
 * `iso` is the country (ISO 3166 alpha-3). Stories in Tanzania (TZA) are grouped on the Africa map; tapping the group zooms in.
 */
export type Story = {
  slug: string; status: 'live' | 'idea';
  title: string; titleSw: string; years: string; place: string;
  lat: number; lon: number; area?: number;
  summary: string; minutes?: number; does?: string[]; href?: string; deeper?: string;
  iso: string; country: string; tags?: string[];
};

export const stories: Story[] = [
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
];
