// 30 fps on a 120 BPM grid: one beat = 15 frames. Cuts land on beats.
export const FPS = 30;
export const BEAT = 15;
const b = (n: number) => n * BEAT;

export const S = {
  init: { from: b(0), dur: b(3) },
  hook: { from: b(3), dur: b(4) },
  verbs: { from: b(7), dur: b(6) },
  stories: { from: b(13), dur: b(6) },
  map: { from: b(19), dur: b(6) },
  adwa: { from: b(25), dur: b(6) },
  musa: { from: b(31), dur: b(6) },
  inside: { from: b(37), dur: b(4) },
  sourced: { from: b(41), dur: b(6) },
  free: { from: b(47), dur: b(4) },
  cta: { from: b(51), dur: b(5) },
  logo: { from: b(56), dur: b(4) },
};
export const TOTAL = b(60); // 900 frames = 30 s
