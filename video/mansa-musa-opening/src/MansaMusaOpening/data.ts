// Every claim on screen, with its evidence tag and source (bibliography: nativemedia src/data/learn/musa.ts).
export type Tag = 'verified' | 'talks' | 'illustrative';
export const MAP = { lon0: -18, lon1: 41, lat0: 9, lat1: 32 }; // map.jpg bounds: NASA Blue Marble (public domain)
export const PLACES: { name: string; at: [number, number]; side?: 'l' | 'r' }[] = [
  { name: 'NIANI?', at: [-8.38, 11.38], side: 'l' }, // the capital's site is debated
  { name: 'WALATA', at: [-7.03, 17.29], side: 'l' },
  { name: 'CAIRO', at: [31.24, 30.05], side: 'l' },
  { name: 'MECCA', at: [39.83, 21.42], side: 'l' },
];
// Illustrative: the sources name Walata and the desert oases, not the exact track (same line as the web story).
export const ROUTE: [number, number][] = [[-8.38, 11.38], [-8.0, 14.2], [-7.03, 17.29], [-3.5, 21.5], [0.3, 27.4], [8.5, 27.6], [17, 27.8], [25.5, 29.2], [29.5, 29.9], [31.24, 30.05], [32.55, 29.95], [34.95, 29.5], [36.5, 27.5], [38.0, 25.6], [39.61, 24.47], [39.83, 21.42]];
export const FACTS = {
  year: { text: '1324', tag: 'verified' as Tag, src: 'Levtzion & Hopkins 2000, p. 268' },
  ruler: { text: 'Ruler of the Mali Empire, c. 1312–1337', tag: 'verified' as Tag, src: 'Levtzion 1963, p. 353' },
  distance: { value: 4300, text: 'km: the whole pilgrimage, by one estimate', tag: 'verified' as Tag, src: 'Gomez 2018, p. 4' },
  route: { tag: 'illustrative' as Tag, text: 'Route illustrative: the sources do not record it exactly' },
  claim: { text: '80 camel-loads of gold', note: 'Figures vary widely between writers. Historians read them as rhetoric, not counts.', tag: 'talks' as Tag, src: 'Schultz 2006; Collet 2019' },
  mosque: { text: 'Djinguereber Mosque, Timbuktu', sub: 'Completed 1327. Still standing.', tag: 'verified' as Tag, src: 'UNESCO 1988' },
};
export const CREDIT = 'Models: illustrative, made in Blender · Map: NASA Blue Marble';
