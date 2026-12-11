/**
 * Interactive story player (African Intelligence: Learn).
 * Reads the scenes from the page, moves a "camera" over the SVG map, shows one short line at a time,
 * runs the interactive moments and plays a small synthesized soundtrack (Web Audio, no files).
 */
type T = { en: string; sw: string };
type Beat = { text: T; date?: T; on?: string[]; view?: (string | [number, number])[] | 'full'; fx?: string; interact?: string };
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
  const B = { lon0: 29.4, lat1: 3.9 }; const K = W / 5.9; // matches the map frame (29.4–35.3°E, 3.9°N down)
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
  };
  /** The free part of the screen, outside the caption and the top bar, in screen pixels. */
  const safeArea = () => {
    const sw = window.innerWidth, sh = window.innerHeight; const top = 96;
    if (cap.hidden) return { x: 0, y: top * 0.6, w: sw, h: sh - top * 0.6 };
    const r = cap.getBoundingClientRect();
    const right = { x: r.right + 16, y: top, w: sw - r.right - 32, h: sh - top - 24 };
    const above = { x: 16, y: top, w: sw - 32, h: r.top - top - 12 };
    return right.w * right.h > above.w * above.h && right.w > 260 ? right : above;
  };
  const viewFor = (spec: Beat['view']) => {
    const sw = window.innerWidth, sh = window.innerHeight; const raw = safeArea();
    // keep icons and labels clear of the edges
    const m = Math.min(44, raw.w * 0.12, raw.h * 0.12); const safe = { x: raw.x + m, y: raw.y + m, w: raw.w - 2 * m, h: raw.h - 2 * m };
    let x0 = 0, y0 = 0, x1 = W, y1 = H;
    if (spec && spec !== 'full') {
      const pts = spec.map(toXY); const xs = pts.map((p) => p[0]); const ys = pts.map((p) => p[1]);
      const pad = 34; x0 = Math.min(...xs) - pad; x1 = Math.max(...xs) + pad; y0 = Math.min(...ys) - pad; y1 = Math.max(...ys) + pad;
      const minS = 150; if (x1 - x0 < minS) { const c = (x0 + x1) / 2; x0 = c - minS / 2; x1 = c + minS / 2; } if (y1 - y0 < minS) { const c = (y0 + y1) / 2; y0 = c - minS / 2; y1 = c + minS / 2; }
    }
    const tw = x1 - x0, th = y1 - y0; const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const s = Math.min(Math.max(safe.w, 120) / tw, Math.max(safe.h, 120) / th); // screen px per map unit
    const vw = sw / s, vh = sh / s;
    const vx = cx - (safe.x + safe.w / 2) / s; const vy = cy - (safe.y + safe.h / 2) / s;
    return [vx, vy, vw, vh];
  };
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
  const ia = (name?: string) => $$('[data-ia]').forEach((el) => { el.hidden = el.dataset.ia !== name; });

  // Border: drag the line from 1°S down to the river.
  const dragline = $<SVGGElement>('[data-dragline]');
  const dragLine = dragline.querySelector('line')!; const dragHandle = dragline.querySelector<SVGGElement>('[data-pin]')!;
  const clip = $<SVGRectElement>('[data-drag-clip]');
  const y0 = Number(dragline.dataset.y0), y1 = Number(dragline.dataset.y1);
  const range = $<HTMLInputElement>('[data-border-range]'); const km = $('[data-km]'); const done = $('[data-border-done]');
  let borderDone = false;
  const setBorder = (v: number) => {
    const y = y0 + (y1 - y0) * (v / 100);
    dragLine.setAttribute('y1', String(y)); dragLine.setAttribute('y2', String(y));
    const [hx] = dragHandle.dataset.pin!.split(' '); dragHandle.dataset.pin = `${hx} ${y}`; apply(view);
    clip.setAttribute('height', String(Math.max(0, y - y0 + 1)));
    km.textContent = Math.round(1900 * v / 100).toLocaleString('en-US');
    if (+range.value !== Math.round(v)) range.value = String(Math.round(v));
    if (v >= 97 && !borderDone) { borderDone = true; done.hidden = false; Snd.fx('chime'); }
  };
  range.addEventListener('input', () => setBorder(+range.value));
  const svgPoint = (e: PointerEvent) => { const m = map.getScreenCTM(); if (!m) return { x: 0, y: 0 }; const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()); return { x: p.x, y: p.y }; };
  let dragging: 'border' | '208' | null = null;
  dragHandle.addEventListener('pointerdown', (e) => { dragging = 'border'; dragHandle.setPointerCapture(e.pointerId); e.preventDefault(); });
  dragHandle.addEventListener('pointermove', (e) => { if (dragging !== 'border') return; const { y } = svgPoint(e); setBorder(Math.max(0, Math.min(100, ((y - y0) / (y1 - y0)) * 100))); });
  dragHandle.addEventListener('pointerup', () => { dragging = null; });

  // Radio: two stations.
  const needle = $('[data-needle]');
  $$<HTMLButtonElement>('[data-station]').forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.station!;
    $$<HTMLButtonElement>('[data-station]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    $$('[data-say]').forEach((p) => { p.hidden = p.dataset.say !== k; });
    needle.style.left = k === 'ug' ? '18%' : '82%';
    Snd.fx('static');
  }));
  const resetRadio = () => { $$('[data-station]').forEach((x) => x.setAttribute('aria-pressed', 'false')); $$('[data-say]').forEach((p) => { p.hidden = true; }); needle.style.left = '50%'; };

  // Lukaya: move the 208th Brigade behind the enemy.
  const u208 = $<SVGGElement>('[data-unit208]');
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

  // The closing question.
  const qopts = $('.qopts'); const qans = $('[data-qans]');
  $$<HTMLButtonElement>('[data-opt]').forEach((b) => b.addEventListener('click', () => {
    $$<HTMLButtonElement>('[data-opt]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    qopts.classList.add('done'); qans.hidden = false; Snd.fx('chime');
  }));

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
    if (moveCamera) { zoomTo(viewFor(b.view ?? s.view)); }
  };
  const go = (i: number) => {
    if (i < 0) return;
    if (i >= steps.length) { showEnd(); return; }
    const prev = cur; cur = i;
    const { s, b } = steps[cur];
    // reset interactive moments when (re)entering them
    if (b.interact === 'border') { borderDone = false; done.hidden = true; setBorder(0); }
    if (b.interact === 'radio') resetRadio();
    if (b.interact === 'lukaya') { lkDone = false; u208.dataset.pin = start208; }
    if (b.interact === 'question') { $$('[data-opt]').forEach((x) => x.setAttribute('aria-pressed', 'false')); qopts.classList.remove('done'); qans.hidden = true; }
    end.hidden = true; cap.hidden = false; hud.hidden = false;
    render(true);
    textEl.classList.remove('in'); void textEl.offsetWidth; textEl.classList.add('in');
    if (prev !== cur) { Snd.mood(s.mood); Snd.tick(); Snd.fx(b.fx); }
  };
  const showEnd = () => {
    end.hidden = false; cap.hidden = true; hud.hidden = true; srcPop.hidden = true;
    zoomTo(viewFor('full'), 2200); Snd.mood(0); Snd.fx('chime');
    $<HTMLElement>('#fin-h').setAttribute('tabindex', '-1'); $<HTMLElement>('#fin-h').focus();
  };
  const next = () => { if (!started) return; if (!end.hidden) return; go(cur + 1); };
  const back = () => { if (!started) return; if (!end.hidden) { go(steps.length - 1); return; } go(cur - 1); };

  // ================= Controls =================
  $$<HTMLButtonElement>('[data-set-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.setLang as 'en' | 'sw')));
  $('[data-lang-toggle]').addEventListener('click', () => setLang(lang === 'en' ? 'sw' : 'en'));
  const mute = $('[data-mute]');
  const syncMute = () => mute.setAttribute('aria-pressed', String(Snd.muted));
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
    if (navigator.share) { try { await navigator.share({ title: document.title, url }); return; } catch (e) { if ((e as DOMException)?.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(url); msg.textContent = lang === 'sw' ? 'Kiungo kimenakiliwa.' : 'Link copied.'; } catch { msg.textContent = url; }
  });

  // Tap anywhere on the map to continue (not during the hands-on moments).
  root.addEventListener('click', (e) => {
    const t = e.target as Element;
    if (!started || !end.hidden || t.closest('button, a, input, label, [data-cap], [data-hud], [data-src-pop], [data-title], [data-end], [data-unit208], [data-dragline]')) return;
    if (!srcPop.hidden) { srcPop.hidden = true; srcBtn.setAttribute('aria-expanded', 'false'); return; }
    const it = steps[cur]?.b.interact; if (it === 'border' || it === 'lukaya') return;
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
  window.addEventListener('resize', () => { clearTimeout(rt); rt = window.setTimeout(() => { if (cur >= 0 && end.hidden) zoomTo(viewFor(steps[cur].b.view ?? steps[cur].s.view), 0); else apply(viewFor('full')); }, 120); });

  // Start: the whole map behind the title.
  setLang(lang); syncMute();
  apply(viewFor('full'));
}

export {};
