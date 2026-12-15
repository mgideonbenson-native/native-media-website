/**
 * Interactive story player (African Intelligence: Learn).
 * Reads the scenes from the page, moves a "camera" over the SVG map, shows one short line at a time,
 * runs the interactive moments and plays a small synthesized soundtrack (Web Audio, no files).
 */
type T = { en: string; sw: string };
type Beat = { text: T; date?: T; on?: string[]; view?: (string | [number, number])[] | 'full'; close?: boolean; fx?: string; interact?: string };
type Scene = { id: string; name: T; date: T; place: T; on: string[]; view: (string | [number, number])[] | 'full'; mood: number; src: string; note?: T; beats: Beat[] };

const root = document.querySelector<HTMLElement>('[data-story]');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = {
  get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* storage unavailable */ } },
};

if (root) {
  const $ = <E extends Element = HTMLElement>(s: string) => root.querySelector<E>(s)!;
  const $$ = <E extends Element = HTMLElement>(s: string) => [...root.querySelectorAll<E>(s)];
  const scenes = JSON.parse(root.dataset.scenes || '[]') as Scene[];
  const placeXY = JSON.parse(root.dataset.places || '{}') as Record<string, [number, number]>;
  const W = Number(root.dataset.w); const H = Number(root.dataset.h);
  // Map projection: 100 units per degree from the frame's top-left corner (data-lon0, data-lat1 on the page).
  const B = { lon0: Number(root.dataset.lon0 ?? 29.4), lat1: Number(root.dataset.lat1 ?? 3.9) }; const K = 100;
  const toXY = (v: string | [number, number]): [number, number] => (typeof v === 'string' ? placeXY[v] : [(v[0] - B.lon0) * K, (B.lat1 - v[1]) * K]);
  const steps = scenes.flatMap((s, si) => s.beats.map((b, bi) => ({ s, b, si, bi })));
  const map = $<SVGSVGElement>('[data-map]');
  const layers = $$<SVGElement>('[data-l]').map((el) => ({ el, ids: (el.getAttribute('data-l') || '').split(' ').filter(Boolean) }));
  const cap = $('[data-cap]'); const hud = $('[data-hud]'); const title = $('[data-title]'); const end = $('[data-end]');
  const textEl = $('[data-text]');
  let lang: 'en' | 'sw' = store.get('nm-story-lang') === 'sw' ? 'sw' : 'en';
  let cur = -1;
  let started = false;

  // ================= Sound =================
  const Snd = (() => {
    let ctx: AudioContext | null = null; let master: GainNode; let drone: GainNode; let tense: GainNode; let wind: GainNode;
    let muted = store.get('nm-story-mute') === '1';
    const noiseBuf = (c: AudioContext, secs = 2) => {
      const b = c.createBuffer(1, c.sampleRate * secs, c.sampleRate); const d = b.getChannelData(0);
      let last = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }
      return b;
    };
    const whiteBuf = (c: AudioContext, secs = 1) => { const b = c.createBuffer(1, c.sampleRate * secs, c.sampleRate); const d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; };
    let white: AudioBuffer;
    const init = () => {
      if (ctx) { ctx.resume(); return; }
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = muted ? 0 : 0.9; master.connect(ctx.destination);
      white = whiteBuf(ctx, 1.5);
      // wind: brown noise through a slowly moving low-pass filter
      const n = ctx.createBufferSource(); n.buffer = noiseBuf(ctx, 4); n.loop = true;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 420;
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.07; const lfoG = ctx.createGain(); lfoG.gain.value = 220; lfo.connect(lfoG).connect(lp.frequency); lfo.start();
      wind = ctx.createGain(); wind.gain.value = 0.16; n.connect(lp).connect(wind).connect(master); n.start();
      // drone: two low tones
      drone = ctx.createGain(); drone.gain.value = 0.05; drone.connect(master);
      [55, 82.41, 110.3].forEach((f, i) => { const o = ctx!.createOscillator(); o.type = i === 2 ? 'triangle' : 'sine'; o.frequency.value = f; const g = ctx!.createGain(); g.gain.value = i === 2 ? 0.25 : 0.6; o.connect(g).connect(drone); o.start(); });
      // tension: a beating pair that grows with the scene's mood
      tense = ctx.createGain(); tense.gain.value = 0; tense.connect(master);
      [146.8, 148.3].forEach((f) => { const o = ctx!.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; const f2 = ctx!.createBiquadFilter(); f2.type = 'lowpass'; f2.frequency.value = 600; const g = ctx!.createGain(); g.gain.value = 0.05; o.connect(f2).connect(g).connect(tense); o.start(); });
    };
    const mood = (m: number) => {
      if (!ctx) return; const t = ctx.currentTime;
      drone.gain.setTargetAtTime(0.04 + m * 0.05, t, 1.2); tense.gain.setTargetAtTime(m * 0.55, t, 1.5); wind.gain.setTargetAtTime(0.18 - m * 0.06, t, 1.5);
    };
    const burst = (at: number, freq: number, q: number, dur: number, vol: number, type: BiquadFilterType = 'lowpass') => {
      if (!ctx) return; const s = ctx.createBufferSource(); s.buffer = white; const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
      const g = ctx.createGain(); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + 0.01); g.gain.exponentialRampToValueAtTime(0.001, at + dur);
      s.connect(f).connect(g).connect(master); s.start(at); s.stop(at + dur + 0.05);
    };
    const tone = (at: number, f0: number, f1: number, dur: number, vol: number, type: OscillatorType = 'sine') => {
      if (!ctx) return; const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, at); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), at + dur);
      const g = ctx.createGain(); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + 0.02); g.gain.exponentialRampToValueAtTime(0.001, at + dur);
      o.connect(g).connect(master); o.start(at); o.stop(at + dur + 0.05);
    };
    const fx = (name?: string) => {
      if (!ctx || !name) return; const t = ctx.currentTime + 0.05;
      if (name === 'boom' || name === 'booms') {
        const n = name === 'boom' ? 1 : 4;
        for (let i = 0; i < n; i++) { const at = t + i * (0.5 + Math.random() * 0.6); burst(at, 260 + Math.random() * 120, 0.7, 1.6, 0.8); tone(at, 70, 32, 0.9, 0.5); }
      } else if (name === 'static') {
        burst(t, 2200, 0.6, 0.7, 0.35, 'bandpass'); burst(t + 0.25, 1200, 1.5, 0.5, 0.2, 'bandpass');
      } else if (name === 'chime') {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(t + i * 0.18, f, f, 1.6, 0.09, 'triangle'));
      } else if (name === 'drop') {
        tone(t, 900, 300, 0.25, 0.12, 'sine'); tone(t + 0.06, 1300, 500, 0.2, 0.06, 'sine');
      } else if (name === 'pull') {
        burst(t, 900, 1.2, 0.35, 0.25, 'bandpass'); tone(t, 180, 90, 0.25, 0.12, 'triangle');
      } else if (name === 'gun') {
        for (let i = 0; i < 14; i++) burst(t + i * 0.09, 1800, 0.8, 0.08, 0.35, 'highpass');
      } else if (name === 'rise') {
        tone(t, 110, 220, 2.2, 0.12, 'triangle'); tone(t + 0.1, 165, 330, 2.2, 0.06, 'sine');
      }
    };
    const tick = () => { if (ctx) tone(ctx.currentTime, 880, 660, 0.12, 0.03, 'sine'); };
    const setMuted = (m: boolean) => { muted = m; store.set('nm-story-mute', m ? '1' : '0'); if (ctx) master.gain.setTargetAtTime(m ? 0 : 0.9, ctx.currentTime, 0.1); };
    return { init, mood, fx, tick, setMuted, get muted() { return muted; } };
  })();

  // ================= Camera =================
  let view = [0, 0, W, H];
  let anim = 0;
  const pins = () => $$<SVGGElement>('[data-pin]');
  let pinScale = 1;
  const setPin = (el: SVGGElement) => {
    const [px, py] = el.dataset.pin!.split(' ').map(Number); const r = el.dataset.rot ? ` rotate(${el.dataset.rot})` : '';
    el.setAttribute('transform', `translate(${px} ${py}) scale(${pinScale})${r}`);
  };
  // Icons that travel: from data-from to data-home when their layer appears.
  const moves = new Map<SVGGElement, { t0: number; dur: number; a: number[]; b: number[] }>();
  let moveRaf = 0;
  const moveLoop = (t: number) => {
    moves.forEach((m, el) => {
      const p = Math.max(0, Math.min(1, (t - m.t0) / m.dur)); const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      el.dataset.pin = `${m.a[0] + (m.b[0] - m.a[0]) * e} ${m.a[1] + (m.b[1] - m.a[1]) * e}`; setPin(el);
      if (p >= 1) moves.delete(el);
    });
    dodge();
    moveRaf = moves.size ? requestAnimationFrame(moveLoop) : 0;
  };
  const startMove = (el: SVGGElement) => {
    const a = el.dataset.from!.split(' ').map(Number); const b = el.dataset.home!.split(' ').map(Number);
    if (reduce) { el.dataset.pin = el.dataset.home!; setPin(el); return; }
    el.dataset.pin = el.dataset.from!; setPin(el);
    moves.set(el, { t0: performance.now() + Number(el.dataset.delay || 0), dur: Number(el.dataset.dur || 1800), a, b });
    if (!moveRaf) moveRaf = requestAnimationFrame(moveLoop);
  };
  const apply = (v: number[]) => {
    view = v;
    const [x, y, w, h] = v;
    const cw = map.clientWidth || window.innerWidth;
    map.setAttribute('viewBox', `${x} ${y} ${w} ${h}`);
    map.style.setProperty('--z', String(cw / w));
    pinScale = w / cw;
    pins().forEach(setPin);
    dodge();
  };
  /** Place labels sit a few pixels from their dot. When story icons (or their labels, or another place's name) are in the way,
   *  try the other sides of the dot (right, left, below, above) and use the first clear spot. Works in screen pixels. */
  type Box = { x: number; y: number; w: number; h: number };
  const hit = (a: Box, b: Box) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
  const textW = (t: Element, px: number) => (t.textContent?.trim().length ?? 0) * px * 0.56; // a rough width, good enough to avoid overlaps
  const visText = (t: Element) => [...t.querySelectorAll('tspan')].find((x) => getComputedStyle(x).display !== 'none') ?? t;
  const dodge = () => {
    const icos = $$<SVGGElement>('.ico.on[data-pin]').map((ic) => {
      const [x, y] = ic.dataset.pin!.split(' ').map(Number); const r = ic.classList.contains('ico--big') ? 22 : 19;
      const t = ic.querySelector('.ico__t'); const own = Number(t?.getAttribute('x') ?? 0); const oy = Number(t?.getAttribute('y') ?? -25);
      return { x, y, r, lab: t ? { w: textW(visText(t), 12.5), own, oy } : null };
    });
    const placed: Box[] = [];
    $$<SVGGElement>('.pl.on[data-pin]').forEach((pl) => {
      const t = pl.querySelector<SVGTextElement>('text'); if (!t) return;
      const x0 = Number(t.dataset.x0 ??= t.getAttribute('x') ?? '8'); const y0 = Number(t.dataset.y0 ??= t.getAttribute('y') ?? '4');
      const a0 = (t.dataset.a0 ??= t.getAttribute('text-anchor') ?? 'start');
      const [px, py] = pl.dataset.pin!.split(' ').map(Number); const w = textW(t, 13);
      // obstacles, in screen px relative to this dot
      const obs: Box[] = [];
      icos.forEach((ic) => {
        const lx = (ic.x - px) / pinScale, ly = (ic.y - py) / pinScale; if (Math.abs(lx) > 160 || Math.abs(ly) > 80) return;
        obs.push({ x: lx - ic.r, y: ly - ic.r, w: ic.r * 2, h: ic.r * 2 });
        if (ic.lab) { const lw = ic.lab.w; const bx = ic.lab.own > 0 ? lx + ic.lab.own : ic.lab.own < 0 ? lx + ic.lab.own - lw : lx - lw / 2; obs.push({ x: bx, y: ly + ic.lab.oy - 11, w: lw, h: 14 }); }
      });
      placed.forEach((b) => obs.push({ x: b.x - px / pinScale, y: b.y - py / pinScale, w: b.w, h: b.h }));
      const box = (x: number, y: number, a: string): Box => ({ x: a === 'end' ? x - w : a === 'middle' ? x - w / 2 : x, y: y - 11, w, h: 14 });
      const tries: [number, number, string][] = [[x0, y0, a0], [8, 4, 'start'], [-8, 4, 'end'], [0, 18, 'middle'], [0, -9, 'middle']];
      // and just past any icon sitting on the dot
      obs.forEach((o) => { if (o.y < 6 && o.y + o.h > -6) { tries.push([o.x + o.w + 3, 4, 'start'], [o.x - 3, 4, 'end']); } if (o.x < 6 && o.x + o.w > -6) tries.push([0, o.y + o.h + 12, 'middle'], [0, o.y - 4, 'middle']); });
      const pick = tries.find(([x, y, a]) => !obs.some((o) => hit(box(x, y, a), o))) ?? tries[0];
      t.setAttribute('x', String(Math.round(pick[0]))); t.setAttribute('y', String(Math.round(pick[1]))); t.setAttribute('text-anchor', pick[2]);
      const b = box(pick[0], pick[1], pick[2]); placed.push({ x: b.x + px / pinScale, y: b.y + py / pinScale, w: b.w, h: b.h });
    });
  };
  /** The free part of the screen, outside the caption and the top bar, in screen pixels. */
  const safeArea = () => {
    const sw = window.innerWidth, sh = window.innerHeight;
    // below the date header, which runs to three lines on a phone
    const when = hud.hidden ? null : hud.querySelector('.hud__when')?.getBoundingClientRect(); const top = Math.max(96, when ? when.bottom + 14 : 0);
    if (cap.hidden) return { x: 0, y: top * 0.6, w: sw, h: sh - top * 0.6 };
    const r = cap.getBoundingClientRect();
    const right = { x: r.right + 16, y: top, w: sw - r.right - 32, h: sh - top - 24 };
    const above = { x: 16, y: top, w: sw - 32, h: r.top - top - 12 };
    return right.w * right.h > above.w * above.h && right.w > 260 ? right : above;
  };
  const viewFor = (spec: Beat['view'], minS = 150) => {
    const sw = window.innerWidth, sh = window.innerHeight; const raw = safeArea();
    // keep icons and labels clear of the edges
    const m = Math.min(44, raw.w * 0.12, raw.h * 0.12); const safe = { x: raw.x + m, y: raw.y + m, w: raw.w - 2 * m, h: raw.h - 2 * m };
    let x0 = 0, y0 = 0, x1 = W, y1 = H;
    if (spec && spec !== 'full') {
      const pts = spec.map(toXY); const xs = pts.map((p) => p[0]); const ys = pts.map((p) => p[1]);
      const pad = 34; x0 = Math.min(...xs) - pad; x1 = Math.max(...xs) + pad; y0 = Math.min(...ys) - pad; y1 = Math.max(...ys) + pad;
      if (x1 - x0 < minS) { const c = (x0 + x1) / 2; x0 = c - minS / 2; x1 = c + minS / 2; } if (y1 - y0 < minS) { const c = (y0 + y1) / 2; y0 = c - minS / 2; y1 = c + minS / 2; }
    }
    const tw = x1 - x0, th = y1 - y0; const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const s = Math.min(Math.max(safe.w, 120) / tw, Math.max(safe.h, 120) / th); // screen px per map unit
    const vw = sw / s, vh = sh / s;
    const vx = cx - (safe.x + safe.w / 2) / s; const vy = cy - (safe.y + safe.h / 2) / s;
    return [vx, vy, vw, vh];
  };
  /** The camera shot for step i: the beat's own view or its scene's; `close` beats may come in nearer (a battle in a small place). */
  const shotOf = (i: number) => viewFor(steps[i].b.view ?? steps[i].s.view, steps[i].b.close ? 70 : 150);
  const zoomTo = (target: number[], dur = 1600) => {
    cancelAnimationFrame(anim);
    if (reduce || dur === 0) { apply(target); return; }
    const from = view.slice(); const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / dur); const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      apply(from.map((f, i) => f + (target[i] - f) * e));
      if (p < 1) anim = requestAnimationFrame(step);
    };
    anim = requestAnimationFrame(step);
  };

  // ================= Language =================
  const setLang = (l: 'en' | 'sw') => {
    lang = l; root.dataset.lang = l; root.setAttribute('lang', l); store.set('nm-story-lang', l);
    $$('[data-set-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setLang === l)));
    if (cur >= 0) render(false);
  };

  // ================= Interactions =================
  // Each story page includes only the hands-on moments it uses; each one below is set up only if its markup exists.
  const ia = (name?: string) => $$('[data-ia]').forEach((el) => { el.hidden = el.dataset.ia !== name; });
  const q = <E extends Element = HTMLElement>(sel: string) => root.querySelector<E>(sel);
  const enter: Record<string, () => void> = {};
  const noTap = new Set<string>(); // moments where tapping the map should not move the story on
  const svgPoint = (e: PointerEvent) => { const m = map.getScreenCTM(); if (!m) return { x: 0, y: 0 }; const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()); return { x: p.x, y: p.y }; };
  let dragging: string | null = null;

  // Border (Kagera): drag the line from 1°S down to the river.
  const dragline = q<SVGGElement>('[data-dragline]');
  if (dragline) {
    const dragLine = dragline.querySelector<SVGPathElement>('.dragline__l')!; const dragHandle = dragline.querySelector<SVGGElement>('[data-pin]')!;
    const clip = $<SVGPathElement>('[data-drag-clip]');
    const y0 = Number(dragline.dataset.y0);
    const pts = (a?: string) => (a ?? '').split(',').filter(Boolean).map((p) => p.split(' ').map(Number));
    const top = pts(dragline.dataset.top); const river = pts(dragline.dataset.river);
    // the river's height under the handle, so dragging the handle down to the river is 100%
    const hx = Number(dragHandle.dataset.pin!.split(' ')[0]);
    const near = river.reduce((b, p) => (Math.abs(p[0] - hx) < Math.abs(b[0] - hx) ? p : b), river[0] ?? [hx, Number(dragline.dataset.y1)]);
    const y1 = near[1];
    const range = $<HTMLInputElement>('[data-border-range]'); const km = $('[data-km]'); const done = $('[data-border-done]');
    let borderDone = false;
    const setBorder = (v: number) => {
      const t = v / 100;
      // each point of the river, lifted back up to 1°S by (1 − t): a straight line at 0%, the river's own course at 100%
      const line = river.map(([x, y]) => `${x} ${(y0 + (y - y0) * t).toFixed(1)}`);
      dragLine.setAttribute('d', `M${line.join('L')}`);
      clip.setAttribute('d', `M${top.map((p) => p.join(' ')).join('L')}L${line.join('L')}Z`);
      dragHandle.dataset.pin = `${hx} ${y0 + (y1 - y0) * t}`; apply(view);
      km.textContent = Math.round(1900 * v / 100).toLocaleString('en-US');
      if (+range.value !== Math.round(v)) range.value = String(Math.round(v));
      if (v >= 97 && !borderDone) { borderDone = true; done.hidden = false; Snd.fx('chime'); dragline.dataset.dragged = '1'; }
    };
    range.addEventListener('input', () => setBorder(+range.value));
    dragHandle.addEventListener('pointerdown', (e) => { dragging = 'border'; dragHandle.setPointerCapture(e.pointerId); e.preventDefault(); });
    dragHandle.addEventListener('pointermove', (e) => { if (dragging !== 'border') return; const { y } = svgPoint(e); setBorder(Math.max(0, Math.min(100, ((y - y0) / (y1 - y0)) * 100))); });
    dragHandle.addEventListener('pointerup', () => { dragging = null; });
    enter.border = () => { borderDone = false; done.hidden = true; setBorder(0); };
    noTap.add('border');
  }

  // Radio (Kagera): two stations.
  const needle = q('[data-needle]');
  if (needle) {
    $$<HTMLButtonElement>('[data-station]').forEach((b) => b.addEventListener('click', () => {
      const k = b.dataset.station!;
      $$<HTMLButtonElement>('[data-station]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      $$('[data-say]').forEach((p) => { p.hidden = p.dataset.say !== k; });
      needle.style.left = k === 'ug' ? '18%' : '82%';
      Snd.fx('static');
    }));
    enter.radio = () => { $$('[data-station]').forEach((x) => x.setAttribute('aria-pressed', 'false')); $$('[data-say]').forEach((p) => { p.hidden = true; }); needle.style.left = '50%'; };
  }

  // Lukaya (Kagera): move the 208th Brigade behind the enemy.
  const u208 = q<SVGGElement>('[data-unit208]');
  if (u208) {
    const start208 = u208.dataset.pin!; const target = $<SVGCircleElement>('[data-target]');
    const tx = +target.getAttribute('cx')!, ty = +target.getAttribute('cy')!;
    let lkDone = false;
    const lkSuccess = () => {
      if (lkDone) return; lkDone = true; u208.dataset.pin = `${tx} ${ty}`; apply(view); Snd.fx('booms');
      const here = cur; setTimeout(() => { if (cur === here) go(cur + 1); }, reduce ? 300 : 1100);
    };
    u208.addEventListener('pointerdown', (e) => { if (lkDone) return; dragging = '208'; u208.setPointerCapture(e.pointerId); e.preventDefault(); });
    u208.addEventListener('pointermove', (e) => { if (dragging !== '208') return; const p = svgPoint(e); u208.dataset.pin = `${p.x} ${p.y}`; apply(view); if (Math.hypot(p.x - tx, p.y - ty) < 22) { dragging = null; lkSuccess(); } });
    u208.addEventListener('pointerup', () => { dragging = null; });
    $('[data-move208]').addEventListener('click', () => {
      if (lkDone) return; const [sx, sy] = start208.split(' ').map(Number); const t0 = performance.now(); const dur = reduce ? 1 : 1400;
      const step = (t: number) => { const p = Math.min(1, (t - t0) / dur); const e = 1 - Math.pow(1 - p, 3); const qx = sx + (tx - sx) * e, qy = sy + (ty - sy) * e - Math.sin(p * Math.PI) * 30; u208.dataset.pin = `${qx} ${qy}`; apply(view); if (p < 1) requestAnimationFrame(step); else lkSuccess(); };
      requestAnimationFrame(step);
    });
    enter.lukaya = () => { lkDone = false; u208.dataset.pin = start208; };
    noTap.add('lukaya');
  }

  // Maji (Maji Maji): add the three ingredients to the gourd.
  const majiBox = q('[data-ia="maji"]');
  if (majiBox) {
    const btns = [...majiBox.querySelectorAll<HTMLButtonElement>('[data-ingr]')]; const gourd = $('[data-gourd]'); const md = $('[data-maji-done]');
    const check = () => {
      const n = btns.filter((b) => b.getAttribute('aria-pressed') === 'true').length; gourd.dataset.fill = String(n);
      if (n === btns.length && md.hidden) { md.hidden = false; Snd.fx('chime'); }
    };
    btns.forEach((b) => b.addEventListener('click', () => { if (b.getAttribute('aria-pressed') === 'true') return; b.setAttribute('aria-pressed', 'true'); Snd.fx('drop'); check(); }));
    enter.maji = () => { btns.forEach((b) => b.setAttribute('aria-pressed', 'false')); md.hidden = true; gourd.dataset.fill = '0'; };
  }

  // Uproot (Maji Maji): tap the cotton plants on the map, or use the button.
  const cotton = $$<SVGGElement>('[data-cotton]');
  if (cotton.length) {
    const ud = $('[data-uproot-done]'); const cnt = q('[data-uproot-n]');
    const pull = (el: SVGGElement) => {
      if (el.classList.contains('pulled')) return; el.classList.add('pulled'); Snd.fx('pull');
      const n = cotton.filter((c) => c.classList.contains('pulled')).length; if (cnt) cnt.textContent = `${n} / ${cotton.length}`;
      if (n === cotton.length && ud.hidden) { ud.hidden = false; Snd.fx('booms'); }
    };
    cotton.forEach((el) => el.addEventListener('click', (e) => { e.stopPropagation(); pull(el); }));
    $('[data-uproot-all]').addEventListener('click', () => cotton.forEach((el, i) => setTimeout(() => pull(el), reduce ? 0 : i * 160)));
    enter.uproot = () => { cotton.forEach((c) => c.classList.remove('pulled')); ud.hidden = true; if (cnt) cnt.textContent = `0 / ${cotton.length}`; };
    noTap.add('uproot');
  }

  // Scorch (Maji Maji): move through time and watch villages burn and hunger spread.
  const scorch = q<HTMLInputElement>('[data-scorch-range]');
  if (scorch) {
    const villages = $$<SVGGElement>('[data-village]'); const year = $('[data-scorch-year]'); const sd = $('[data-scorch-done]');
    const set = (v: number) => {
      const labels = ((lang === 'sw' ? year.dataset.labelsSw : year.dataset.labels) || '').split('|');
      villages.forEach((el) => el.classList.toggle('burnt', v >= Number(el.dataset.t)));
      year.textContent = labels[Math.min(labels.length - 1, Math.floor((v / 100) * labels.length))] || '';
      if (v >= 98 && sd.hidden) { sd.hidden = false; Snd.fx('boom'); }
    };
    scorch.addEventListener('input', () => set(+scorch.value));
    enter.scorch = () => { scorch.value = '0'; sd.hidden = true; set(0); };
    noTap.add('scorch');
  }

  // Reveal (generic): buttons that reveal an answer. data-reveal="any" finishes on the first choice, "all" when every button is opened.
  // data-reveal="quiz": guess first. The button with data-right is the answer; a wrong guess shows [data-rv-no] and lets you try again.
  $$('[data-ia][data-reveal]').forEach((box) => {
    const name = box.dataset.ia!; const mode = box.dataset.reveal; const btns = [...box.querySelectorAll<HTMLButtonElement>('[data-rv]')]; const rd = box.querySelector<HTMLElement>('[data-rv-done]');
    if (mode === 'quiz') {
      const no = box.querySelector<HTMLElement>('[data-rv-no]');
      btns.forEach((b) => b.addEventListener('click', () => {
        if (box.classList.contains('is-done')) return;
        b.setAttribute('aria-pressed', 'true');
        if ('right' in b.dataset) { b.classList.add('is-right'); if (no) no.hidden = true; if (rd) rd.hidden = false; box.classList.add('is-done'); Snd.fx('chime'); }
        else { b.classList.add('is-wrong'); b.disabled = true; if (no) no.hidden = false; Snd.fx('drop'); }
      }));
      enter[name] = () => { btns.forEach((b) => { b.setAttribute('aria-pressed', 'false'); b.classList.remove('is-right', 'is-wrong'); b.disabled = false; }); if (rd) rd.hidden = true; if (no) no.hidden = true; box.classList.remove('is-done'); };
      return;
    }
    // a running total: buttons with data-add="<number>" add it to [data-rv-sum] when pressed (e.g. turbines switched on, in MW)
    const sum = box.querySelector<HTMLElement>('[data-rv-sum]');
    const total = () => { if (sum) sum.textContent = btns.filter((x) => x.getAttribute('aria-pressed') === 'true').reduce((s, x) => s + Number(x.dataset.add || 0), 0).toLocaleString('en-US'); };
    btns.forEach((b) => b.addEventListener('click', () => {
      if (mode === 'any' && btns.some((x) => x.getAttribute('aria-pressed') === 'true')) return;
      b.setAttribute('aria-pressed', 'true'); Snd.fx('drop'); total();
      const n = btns.filter((x) => x.getAttribute('aria-pressed') === 'true').length;
      if (rd && rd.hidden && (mode === 'any' || n === btns.length)) { rd.hidden = false; box.classList.add('is-done'); Snd.fx('chime'); }
    }));
    enter[name] = () => { btns.forEach((b) => b.setAttribute('aria-pressed', 'false')); if (rd) rd.hidden = true; box.classList.remove('is-done'); total(); };
  });

  // Gather (generic): a slider that moves map markers from data-a to data-b (for example, homes into villages).
  // Markers (inside the SVG map) with data-ga="<moment name>" belong to that moment only; an empty data-ga belongs to every gather moment.
  $$('[data-ia]').forEach((box) => {
    const range = box.querySelector<HTMLInputElement>('[data-gather-range]'); if (!range) return;
    const name = box.dataset.ia!; const items = $$<SVGGElement>('svg [data-ga]').filter((el) => !el.dataset.ga || el.dataset.ga === name); const yr = box.querySelector<HTMLElement>('[data-gather-year]'); const gd = box.querySelector<HTMLElement>('[data-gather-done]');
    const set = (v: number) => {
      const t = v / 100;
      items.forEach((el) => {
        const a = el.dataset.a!.split(' ').map(Number); const b = el.dataset.b!.split(' ').map(Number); const k = Math.min(1, Math.max(0, (t - Number(el.dataset.t || 0)) / 0.35));
        el.dataset.pin = `${a[0] + (b[0] - a[0]) * k} ${a[1] + (b[1] - a[1]) * k}`; setPin(el); el.classList.toggle('moved', k >= 1);
      });
      if (yr) { const labels = ((lang === 'sw' ? yr.dataset.labelsSw : yr.dataset.labels) || '').split('|'); yr.textContent = labels[Math.min(labels.length - 1, Math.floor(t * labels.length))] || ''; }
      // [data-gt="<0–100>"] inside the moment: switched to .past once the slider passes that value (e.g. lorries a train replaces)
      // (or anywhere on the page with data-gm="<moment name>", e.g. stations a train has passed)
      [...box.querySelectorAll<HTMLElement>('[data-gt]'), ...$$(`[data-gm="${name}"]`)].forEach((el) => el.classList.toggle('past', v >= Number(el.dataset.gt)));
      if (gd && v >= 98 && gd.hidden) { gd.hidden = false; Snd.fx('chime'); }
    };
    range.addEventListener('input', () => set(+range.value));
    enter[name] = () => { range.value = '0'; if (gd) gd.hidden = true; set(0); };
    noTap.add(name);
  });

  // The closing question.
  const qopts = q('.qopts'); const qans = q('[data-qans]');
  let picked: HTMLButtonElement | null = null; // the reader's answer, offered when they share the story
  if (qopts && qans) {
    $$<HTMLButtonElement>('[data-opt]').forEach((b) => b.addEventListener('click', () => {
      picked = b;
      $$<HTMLButtonElement>('[data-opt]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      qopts.classList.add('done'); qans.hidden = false; Snd.fx('chime');
    }));
    enter.question = () => { picked = null; $$('[data-opt]').forEach((x) => x.setAttribute('aria-pressed', 'false')); qopts.classList.remove('done'); qans.hidden = true; };
  }

  // ================= Rendering a step =================
  const render = (moveCamera = true) => {
    const { s, b, si } = steps[cur];
    const on = new Set([...s.on, ...(b.on ?? [])]);
    layers.forEach(({ el, ids }) => {
      const was = el.classList.contains('on'); const now = ids.some((i) => on.has(i));
      if (now && !was && el.dataset.delay && !el.dataset.from) el.style.transitionDelay = `${el.dataset.delay}ms`;
      if (!now) el.style.transitionDelay = '';
      el.classList.toggle('on', now);
      if (el.dataset.from) { if (now && !was) startMove(el as SVGGElement); if (!now) { moves.delete(el as SVGGElement); el.dataset.pin = el.dataset.home!; } }
    });
    $$('[data-l="lk-enemy"]').forEach((el) => el.classList.toggle('broken', on.has('lk-break')));
    $('[data-date]').textContent = (b.date ?? s.date)[lang];
    $('[data-place]').textContent = s.place[lang];
    $('[data-chapter]').textContent = `${String(si + 1).padStart(2, '0')} / ${String(scenes.length).padStart(2, '0')}`;
    $('[data-cap-ch]').textContent = s.name[lang];
    textEl.textContent = b.text[lang];
    $('[data-pos]').textContent = `${cur + 1} / ${steps.length}`;
    $('[data-bar]').style.width = `${((cur + 1) / steps.length) * 100}%`;
    $('[data-src]').textContent = s.src;
    $('[data-note]').textContent = s.note ? s.note[lang] : '';
    ia(b.interact);
    $<HTMLButtonElement>('[data-back]').disabled = cur === 0;
    if (moveCamera) { zoomTo(shotOf(cur)); }
    // Let other modules follow the story (the 3D view in story3d.ts listens for this).
    root.dispatchEvent(new CustomEvent('story:step', { detail: { index: cur, scene: s, beat: b, on: [...on], moveCamera } }));
  };
  const go = (i: number) => {
    if (i < 0) return;
    if (i >= steps.length) { showEnd(); return; }
    const prev = cur; cur = i;
    const { s, b } = steps[cur];
    // reset interactive moments when (re)entering them
    if (b.interact) enter[b.interact]?.();
    end.hidden = true; cap.hidden = false; hud.hidden = false;
    render(true);
    textEl.classList.remove('in'); void textEl.offsetWidth; textEl.classList.add('in');
    if (prev !== cur) { Snd.mood(s.mood); Snd.tick(); Snd.fx(b.fx); }
  };
  const showEnd = () => {
    end.hidden = false; cap.hidden = true; hud.hidden = true; srcPop.hidden = true;
    zoomTo(viewFor('full'), 2200); Snd.mood(0); Snd.fx('chime');
    root.dispatchEvent(new CustomEvent('story:end'));
    $<HTMLElement>('#fin-h').setAttribute('tabindex', '-1'); $<HTMLElement>('#fin-h').focus();
  };
  const next = () => { if (!started) return; if (!end.hidden) return; go(cur + 1); };
  const back = () => { if (!started) return; if (!end.hidden) { go(steps.length - 1); return; } go(cur - 1); };

  // ================= Controls =================
  $$<HTMLButtonElement>('[data-set-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.setLang as 'en' | 'sw')));
  $('[data-lang-toggle]').addEventListener('click', () => setLang(lang === 'en' ? 'sw' : 'en'));
  const mute = $('[data-mute]');
  const syncMute = () => mute.setAttribute('aria-pressed', String(!Snd.muted)); // the button is called Sound: pressed = sound on
  mute.addEventListener('click', () => { Snd.init(); Snd.setMuted(!Snd.muted); syncMute(); });
  const srcBtn = $('[data-src-toggle]'); const srcPop = $('[data-src-pop]');
  srcBtn.addEventListener('click', () => { srcPop.hidden = !srcPop.hidden; srcBtn.setAttribute('aria-expanded', String(!srcPop.hidden)); });
  $('[data-begin]').addEventListener('click', () => {
    Snd.init(); started = true; title.hidden = true; go(0);
    $<HTMLButtonElement>('[data-next]').focus({ preventScroll: true });
  });
  $('[data-next]').addEventListener('click', next);
  $('[data-back]').addEventListener('click', back);
  $('[data-again]').addEventListener('click', () => { go(0); $<HTMLButtonElement>('[data-next]').focus(); });
  $('[data-share]').addEventListener('click', async () => {
    const url = location.href.split('#')[0]; const msg = $('[data-share-msg]');
    const answer = picked?.querySelector(`[data-${lang}]`)?.textContent?.trim();
    const text = answer ? (lang === 'sw' ? `Jibu langu: ${answer}` : `My answer: ${answer}`) : undefined;
    if (navigator.share) { try { await navigator.share({ title: document.title, text, url }); return; } catch (e) { if ((e as DOMException)?.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(text ? `${text} ${url}` : url); msg.textContent = lang === 'sw' ? 'Kiungo kimenakiliwa.' : 'Link copied.'; } catch { msg.textContent = url; }
  });

  // Tap anywhere on the map to continue (not during the hands-on moments).
  root.addEventListener('click', (e) => {
    const t = e.target as Element;
    if (root.dataset.dragged) { delete root.dataset.dragged; return; } // a drag that turned the 3D view is not a tap
    if (!started || !end.hidden || t.closest('button, a, input, label, [data-cap], [data-hud], [data-src-pop], [data-title], [data-end], [data-unit208], [data-dragline], [data-cotton]')) return;
    if (!srcPop.hidden) { srcPop.hidden = true; srcBtn.setAttribute('aria-expanded', 'false'); return; }
    const it = steps[cur]?.b.interact; if (it && noTap.has(it)) return;
    next();
  });
  // Swipe left / right.
  let sx = 0, sy = 0, st = 0;
  root.addEventListener('touchstart', (e) => { const t = e.touches[0]; sx = t.clientX; sy = t.clientY; st = Date.now(); }, { passive: true });
  root.addEventListener('touchend', (e) => {
    if (dragging || !started) return; const t = e.changedTouches[0]; const dx = t.clientX - sx, dy = t.clientY - sy;
    if (Date.now() - st < 700 && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5 && !(e.target as Element).closest('input')) { if (dx < 0) next(); else back(); }
  });
  // Keyboard: space / → / PageDown next, ← / PageUp back.
  document.addEventListener('keydown', (e) => {
    if (!started) return;
    const t = e.target as HTMLElement; const onControl = t.matches('button, a, input, summary, select, textarea');
    if (t.matches('input[type="range"]') && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && !onControl)) { e.preventDefault(); next(); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); back(); }
    else if (e.key === 'Escape' && !srcPop.hidden) { srcPop.hidden = true; srcBtn.setAttribute('aria-expanded', 'false'); srcBtn.focus(); }
  });
  let rt = 0;
  // when the caption box grows (a radio station's words, a revealed answer), fit the shot again in the space that is left
  let capH = 0; let capT = 0;
  new ResizeObserver(() => {
    const h = cap.getBoundingClientRect().height; if (Math.abs(h - capH) < 24) return; const grew = capH > 0; capH = h;
    if (!grew || cur < 0 || !end.hidden) return;
    clearTimeout(capT); capT = window.setTimeout(() => zoomTo(shotOf(cur), 700), 60);
  }).observe(cap);
  window.addEventListener('resize', () => { clearTimeout(rt); rt = window.setTimeout(() => { if (cur >= 0 && end.hidden) zoomTo(shotOf(cur), 0); else apply(viewFor('full')); }, 120); });

  // Start: the whole map behind the title.
  setLang(lang); syncMute();
  apply(viewFor('full'));
}

export {};
