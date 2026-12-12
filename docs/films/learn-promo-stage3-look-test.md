# Learn promo (social, vertical): stage 3 look test

**Status:** first full cut, waiting for Gideon's approval. Two versions, English and Kiswahili. Not posted anywhere.

## Brief (from Gideon)
- Vertical 9:16, 20–30 s, for boosting on Instagram, TikTok and Facebook to bring people to /learn.
- About the whole Learn section. Audience: students and young people.
- On-screen text and music, no voice. **Delivered silent**: Gideon adds a track in the app.
- Real screen captures of the site. English plus a Kiswahili version.
- CTA: "Explore free at nativemedia.co.tz/learn".

## What was built
- 1080×1920, 30 fps, 30 s (900 frames), Remotion 4.0.546. Compositions `LearnPromo-EN` and `LearnPromo-SW`.
- **Rendered in the cloud sandbox**, not on Gideon's PC. Typecheck passed.
- Frames checked in the finished MP4s: EN at 1, 2.7, 3.7, 4.7, 6.2, 8.3, 9.3, 11, 14.3, 16.7, 17.3, 19.2, 20, 21.3, 22.7, 23.3, 24.7, 26.3, 27.7, 28.7 s; SW at 2.7, 4.2, 6.2, 9.3, 11, 14.3, 14.5, 17.3, 20, 23.3, 24.7 s.
- Source: `video/learn-promo/`. Captures: `node capture/capture.cjs all` with the site running on `npx astro preview --port 4597`. The capture JPGs and the MP4s are not committed (they can be regenerated). Render: `npm run render:en` / `npm run render:sw` (add `--browser-executable=…` in the sandbox).

## Inspiration (Gideon's Pinterest pins) and what was taken
1. Josh Banks studios, "Motion graphics" (green fintech promo): phone screens with real UI, counters, pill buttons, overlapping cards. → phone mockups with real site captures, the 0→7 counter, the overlapping "sourced / debates" cards.
2. hvmudvlab showreel (black, cream and orange, 120 BPM): beat-cut kinetic type, monospace HUD labels, timecode, chapter counter and progress bar, marquee wall, big wordmark end. → the backbone of the look. Cuts land on a 120 BPM grid (one beat = 15 frames), so a 120 BPM track will sit on the cuts.
3. Vandmark/NatDemy education promo: "now in your hands" phone rise, feature lists stacking as pills, small word over a big word. → the phone rise, the seven story pills, small-italic over heavy headlines.

## Beats (EN; SW mirrors it)
| Time | Scene | On screen | Check |
|---|---|---|---|
| 0–1.5 s | Init | ring, orange dot, typing "> LOADING AFRICAN HISTORY", ghost years 1324/1896/1905/1964 | years are real story years |
| 1.5–3.5 s | Hook | "History class, / BUT YOU CAN" | |
| 3.5–6.5 s | Verbs (orange) | FLY. DRAG. TAP. DECIDE. → "your way through HISTORY." | each is something the stories let you do (3D camera, drag sliders, tap reveals, end question) |
| 6.5–9.5 s | Stories (cream) | 7 interactive stories, seven pills with years | 7 live stories in `src/data/learn/stories.ts`; Mansa Musa marked NEW (latest) |
| 9.5–12.5 s | Map | phone rises with the /learn map, taps Mali and Adwa | real capture |
| 12.5–15.5 s | Adwa | full-screen 3D flyover, "Fly over the real mountains of Adwa" | terrain is real elevation data (story credit) |
| 15.5–18.5 s | Mali | phone, finger drags Musa's caravan across the Sahara | real capture of the journey slider |
| 18.5–20.5 s | Inside (cream) | "You're inside the story." two phones: Liberation, Maji Maji | real captures |
| 20.5–23.5 s | Sources | phone opens Source popup; cards "Every fact sourced." / "Debates labelled." | every step has a Source button; every go-deeper page labels contested points. Wording softened from "Myths flagged" so it is true for all 7 stories |
| 23.5–25.5 s | Free (orange) | marquee FREE • ENGLISH • KISWAHILI • TEACHER'S GUIDES; card "Free. English and Kiswahili. Teacher's guides included." | every story has EN/SW and a go-deeper teacher's guide |
| 25.5–28 s | CTA | LEARN. / African Intelligence / nativemedia.co.tz/learn / EXPLORE FREE → | |
| 28–30 s | End | white card, Native Media logo | house end card |

## Decisions
- **Orange floods on two beats** (Verbs, Free). The house rule keeps orange as a signal, not a fill; here it follows Gideon's inspiration pin and is used only as a beat accent. Easy to switch to black if he prefers.
- **Poppins only** (heavy + light italic). The showreel pin uses a serif italic; light Poppins italic plays that part to stay on brand.
- **No AI images.** Everything is either type or a real capture of the site.
- Safe zones: captions sit between y 250 and 1540 px, clear of the Reels/TikTok top bar and caption/button area. Only the HUD decoration (labels, timecode, progress bar) sits outside.
- The /learn map shot is the English landing page in both versions (the landing page has no Kiswahili mode); the story shots are captured in the right language.

## Open
- **Kiswahili text needs a native speaker's check before the SW cut is posted** (all of `COPY.sw` and `STORIES.sw` in `src/LearnPromo/data.ts`; in particular "LAKINI SASA … PAA. BURUTA. GUSA. AMUA. ndani ya HISTORIA." and "Hoja zenye utata zinatajwa.").
- Gideon to approve the look, then add music in the app. For Reels/TikTok, a 120 BPM track lines up with the cuts.
- If wanted: a 15 s cutdown, or a square 1:1 version for feed ads.
