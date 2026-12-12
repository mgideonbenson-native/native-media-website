# Mansa Musa opening film: stage 3 look test

**Status:** look test, waiting for Gideon's approval (hard gate). It is not on the website yet.

## What was built
- A 30-second opening film, 1920×1080 at 30 fps, made in Remotion 4.0.546.
- **Rendered in the cloud sandbox**, not on Gideon's PC. Typecheck passed.
- I checked stills at frames 50, 160, 330, 430, 560, 720 and 860, and frames from the finished MP4 at 2, 6.9, 10, 15.5, 20, 23, 26.6 and 29 s.
- Source is in `video/mansa-musa-opening/` in the website repo. On the PC, copy `src/MansaMusaOpening` and `public/mansa-musa` into `Documents/native-media-videos`, or run `render-mansa-musa.bat` from that folder.

## Beats
| Time | Picture | On screen | Evidence |
|---|---|---|---|
| 0–7 s | Blender still: caravan at golden hour, slow push | 1324 → MANSA MUSA, "Ruler of the Mali Empire, c. 1312–1337" | verified (Levtzion & Hopkins 2000; Levtzion 1963) |
| 7–15 s | NASA Blue Marble map; orange route draws Niani? → Walata → Cairo → Mecca | ≈ 4,300 km, "the whole pilgrimage, by one estimate" | figure verified (Gomez 2018, p. 4); route ILLUSTRATIVE (grey stamp) |
| 15–21 s | Blender still: camels carrying gold at dusk | "80 camel-loads of gold" in thin, low-opacity type | talks / "The chroniclers' claim" stamp (Schultz 2006; Collet 2019) |
| 21–26 s | Blender still: Djinguereber-style mosque, palms, scholars | 1327 · Djinguereber Mosque, Timbuktu · still standing | verified, UNESCO World Heritage stamp (UNESCO 1988) |
| 26–30 s | White card | Native Media logo reveal | n/a |

## Decisions
- **No AI images.** The three plates are Cycles renders of the story's own low-poly Blender models, made with `blender-stills.py`. They are labelled "Models: illustrative, made in Blender".
- **Map:** NASA Blue Marble (August 2004, public domain), the same image the 3D story uses.
- **Orange:** one signal per frame (MUSA, the route, 1327).
- **Niani** carries a question mark, because the capital's site is debated.
- **No sound.** There is no licensed or Native Media score for this film yet, so the MP4 is silent.
- **Mansa close-up dropped.** The low-poly figure looked like a toy up close, so it is not in the film.

## Open
- Gideon to approve or redirect the look. Main questions: is the low-poly Blender style right for Native Media, or should the plates move to maps and type only?
- Music and SFX.
- A vertical cutdown.
- Embedding on `/learn/mansa-musa`, only after approval.
