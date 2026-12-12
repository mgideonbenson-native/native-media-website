// Learn promo: all on-screen words, story list and tap positions.
// Every claim here is checked against the live site (see docs/films/learn-promo-stage3-look-test.md).
// KISWAHILI: drafted by Claude, NOT yet checked by a native speaker. Do not publish the SW cut until it is.

export type Lang = 'en' | 'sw';
export const URL = 'nativemedia.co.tz/learn';
export const BRAND = 'African Intelligence: Learn';

type Copy = {
  init: string; hookSmall: string; hookBig: string; verbs: string[]; endSmall: string; endBig: string;
  count: string[]; mapSmall: string; mapBig: string; adwaTag: string; adwa: string[]; musaTag: string; musa: string[];
  inside: string[]; sourced: string; debated: string; marquee: string[]; free: string[]; cta: string;
  chapters: string[];
};

export const COPY: Record<Lang, Copy> = {
  en: {
    init: '> LOADING AFRICAN HISTORY',
    hookSmall: 'History class,', hookBig: 'BUT YOU CAN',
    verbs: ['FLY.', 'DRAG.', 'TAP.', 'DECIDE.'],
    endSmall: 'your way through', endBig: 'HISTORY.',
    count: ['interactive stories', 'from African history'],
    mapSmall: 'pick a story on', mapBig: 'THE MAP OF AFRICA',
    adwaTag: '3D · ADWA, ETHIOPIA · 1896', adwa: ['Fly over the real', 'mountains of Adwa'],
    musaTag: '3D · THE SAHARA · 1324', musa: ['Drag Mansa Musa’s', 'caravan across the Sahara'],
    inside: ['You’re inside', 'the story.'],
    sourced: 'Every fact sourced.', debated: 'Debates labelled.',
    marquee: ['FREE', 'ENGLISH', 'KISWAHILI', 'TEACHER’S GUIDES'],
    free: ['Free. English and Kiswahili.', 'Teacher’s guides included.'],
    cta: 'EXPLORE FREE',
    chapters: ['INIT', 'HOOK', 'VERBS', 'STORIES', 'MAP', 'ADWA', 'MALI', 'INSIDE', 'SOURCES', 'FREE', 'LEARN', 'END'],
  },
  sw: {
    init: '> INAPAKIA HISTORIA YA AFRIKA',
    hookSmall: 'Somo la historia,', hookBig: 'LAKINI SASA',
    verbs: ['PAA.', 'BURUTA.', 'GUSA.', 'AMUA.'],
    endSmall: 'ndani ya', endBig: 'HISTORIA.',
    count: ['hadithi shirikishi', 'za historia ya Afrika'],
    mapSmall: 'chagua hadithi kwenye', mapBig: 'RAMANI YA AFRIKA',
    adwaTag: '3D · ADWA, ETHIOPIA · 1896', adwa: ['Paa juu ya milima', 'halisi ya Adwa'],
    musaTag: '3D · SAHARA · 1324', musa: ['Buruta msafara wa', 'Mansa Musa kuvuka Sahara'],
    inside: ['Uko ndani ya', 'hadithi.'],
    sourced: 'Kila taarifa ina chanzo.', debated: 'Hoja zenye utata zinatajwa.',
    marquee: ['BURE', 'KISWAHILI', 'KIINGEREZA', 'MIONGOZO YA WALIMU'],
    free: ['Bure. Kiswahili na Kiingereza.', 'Pamoja na miongozo ya walimu.'],
    cta: 'GUNDUA BURE',
    chapters: ['ANZA', 'SOMO', 'VITENDO', 'HADITHI', 'RAMANI', 'ADWA', 'MALI', 'NDANI', 'VYANZO', 'BURE', 'LEARN', 'MWISHO'],
  },
};

// The seven live stories (src/data/learn/stories.ts), oldest first.
export const STORIES: Record<Lang, [string, string][]> = {
  en: [['Mansa Musa', '1324'], ['Battle of Adwa', '1896'], ['Maji Maji War', '1905'], ['Liberation', '1961–94'], ['The Union', '1964'], ['Arusha Declaration', '1967'], ['Kagera War', '1978']],
  sw: [['Mansa Musa', '1324'], ['Vita vya Adwa', '1896'], ['Vita vya Maji Maji', '1905'], ['Ukombozi', '1961–94'], ['Muungano', '1964'], ['Azimio la Arusha', '1967'], ['Vita vya Kagera', '1978']],
};
// Years of real stories, flashed in the opening.
export const YEARS = ['1324', '1896', '1905', '1964'];

// Screen captures (390×844 CSS px, saved at 2×). Tap positions are in CSS px; frames are clip frames.
export type Tap = { at: number; x: number; y: number; len?: number; x2?: number };
export const CLIPS = {
  landing: { frames: 90, langs: ['en'], taps: [{ at: 24, x: 97, y: 222 }, { at: 60, x: 300, y: 235 }] as Tap[] },
  'adwa-clean': { frames: 90, langs: ['en', 'sw'], taps: [] as Tap[] },
  'musa-journey': { frames: 90, langs: ['en', 'sw'], taps: [{ at: 6, x: 30, y: 686, len: 78, x2: 363 }] as Tap[] },
  'musa-source': { frames: 90, langs: ['en', 'sw'], taps: [{ at: 36, x: 292, y: 38 }] as Tap[] },
  liberation: { frames: 60, langs: ['en', 'sw'], taps: [{ at: 6, x: 320, y: 797 }] as Tap[] },
  majimaji: { frames: 60, langs: ['en', 'sw'], taps: [{ at: 6, x: 320, y: 797 }] as Tap[] },
};
export type ClipName = keyof typeof CLIPS;
