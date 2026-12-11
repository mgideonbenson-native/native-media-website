/**
 * Interactions for African Intelligence: Learn pages: the campaign map stepper, list filters and the quiz.
 * Everything enhances HTML that already reads fully without scripting.
 */
const root = document.querySelector<HTMLElement>('[data-learn]');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (root) {
  // ---------- Campaign map: one step at a time ----------
  const cmp = root.querySelector<HTMLElement>('[data-campaign]');
  const map = cmp?.querySelector<SVGSVGElement>('[data-map]');
  if (cmp && map) {
    const cards = [...cmp.querySelectorAll<HTMLElement>('[data-stepcard]')];
    const n = cards.length;
    const ctrl = cmp.querySelector<HTMLElement>('[data-ctrl]')!;
    const range = cmp.querySelector<HTMLInputElement>('[data-range]')!;
    const pos = cmp.querySelector<HTMLElement>('[data-pos]')!;
    const play = cmp.querySelector<HTMLButtonElement>('[data-play]')!;
    const playL = cmp.querySelector<HTMLElement>('[data-play-l]')!;
    const live = cmp.querySelector<HTMLElement>('[data-live]')!;
    const phaseBox = cmp.querySelector<HTMLElement>('[data-phases]');
    const placeEls = [...map.querySelectorAll<SVGGElement>('[data-place]')];
    const arrowEls = [...map.querySelectorAll<SVGPathElement>('[data-arrow]')];
    // What each step shows comes from its card data, rendered on the server into the step list.
    const stepData = JSON.parse(cmp.dataset.steps || '[]') as { places: string[]; arrows: string[]; salient?: boolean; offMap?: boolean; border?: boolean; phase: string; view: number[] }[];
    // ---- Zoom: the map eases to each step's area. Pinned labels and markers keep their size.
    const [, , W, H] = map.viewBox.baseVal ? [0, 0, map.viewBox.baseVal.width, map.viewBox.baseVal.height] : [0, 0, 590, 690];
    const full = [0, 0, W, H];
    const pins = [...map.querySelectorAll<SVGGElement>('[data-pin]')].map((el) => ({ el, xy: el.dataset.pin!.split(' ').map(Number) }));
    const overlays = [...map.querySelectorAll<SVGGElement>('[data-ov]')];
    const kmA = map.querySelector<SVGLineElement>('[data-km-a]'); const kmB = map.querySelector<SVGLineElement>('[data-km-b]'); const kmT = map.querySelector<SVGTextElement>('[data-km-t]');
    const km = Number(map.querySelector<SVGGElement>('[data-km]')?.dataset.km || 0);
    const zoomBtn = cmp.querySelector<HTMLButtonElement>('[data-zoom]');
    let view = full.slice();
    let anim = 0;
    const apply = (v: number[]) => {
      view = v;
      const [x, y, w, h] = v; const z = W / w;
      // Labels, markers and overlays keep the same size on screen at any zoom and screen width.
      const sc = w / (map.clientWidth || W);
      map.setAttribute('viewBox', `${x} ${y} ${w} ${h}`);
      map.style.setProperty('--z', String(z));
      pins.forEach(({ el, xy }) => el.setAttribute('transform', `translate(${xy[0]} ${xy[1]}) scale(${sc})`));
      overlays.forEach((el) => {
        const k = el.dataset.ov;
        const ox = k === 'tr' || k === 'br' ? x + w : x; const oy = k === 'bl' || k === 'br' ? y + h : y;
        el.setAttribute('transform', `translate(${ox} ${oy}) scale(${sc})`);
      });
      if (km && kmA && kmB && kmT) { const L = km / sc; kmA.setAttribute('x2', String(L)); kmB.setAttribute('x1', String(L)); kmB.setAttribute('x2', String(L)); kmT.setAttribute('x', String(L / 2)); }
    };
    const zoomTo = (target: number[]) => {
      cancelAnimationFrame(anim);
      if (reduce) { apply(target); return; }
      const from = view.slice(); const t0 = performance.now(); const dur = 1100;
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / dur); const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        apply(from.map((f, i) => f + (target[i] - f) * e));
        if (p < 1) anim = requestAnimationFrame(tick);
      };
      anim = requestAnimationFrame(tick);
    };
    window.addEventListener('resize', () => apply(view));
    const wantFull = () => zoomBtn?.getAttribute('aria-pressed') === 'true';
    zoomBtn?.addEventListener('click', () => {
      zoomBtn.setAttribute('aria-pressed', String(!wantFull()));
      zoomTo(wantFull() ? full : stepData[cur - 1].view);
    });
    let cur = 1;
    let timer: number | undefined;
    const pad = (v: number) => String(v).padStart(2, '0');

    const show = (i: number, announce = true) => {
      cur = Math.max(1, Math.min(n, i));
      const s = stepData[cur - 1];
      cards.forEach((c, k) => c.classList.toggle('is-now', k === cur - 1));
      placeEls.forEach((p) => {
        const first = Number(p.dataset.first);
        const now = s.places.includes(p.dataset.place!);
        p.classList.toggle('is-now', now);
        p.classList.toggle('is-past', !now && first > 0 && first < cur);
      });
      arrowEls.forEach((a) => a.classList.toggle('is-on', s.arrows.includes(a.dataset.arrow!)));
      map.classList.toggle('show-salient', !!s.salient);
      map.classList.toggle('show-offmap', !!s.offMap);
      map.classList.toggle('show-border', !!s.border);
      map.dataset.step = String(cur);
      if (!wantFull()) zoomTo(s.view);
      range.value = String(cur);
      range.setAttribute('aria-valuetext', `Step ${cur} of ${n}: ${cards[cur - 1].querySelector('.step__t')?.textContent ?? ''}`);
      pos.textContent = `${pad(cur)} / ${pad(n)}`;
      phaseBox?.querySelectorAll<HTMLElement>('[data-phase]').forEach((el) => el.classList.toggle('is-on', el.dataset.phase === s.phase));
      if (announce) {
        const c = cards[cur - 1];
        live.textContent = `Step ${cur} of ${n}. ${c.querySelector('.step__d')?.textContent?.replace(/^\d+\s*/, '') ?? ''}. ${c.querySelector('.step__t')?.textContent ?? ''}.`;
      }
    };
    const stop = () => { clearInterval(timer); timer = undefined; play.setAttribute('aria-pressed', 'false'); playL.textContent = 'Play'; };
    const start = () => {
      if (cur >= n) show(1);
      play.setAttribute('aria-pressed', 'true'); playL.textContent = 'Pause';
      timer = window.setInterval(() => { if (cur >= n) stop(); else show(cur + 1); }, reduce ? 7000 : 5200);
    };

    cmp.querySelector('[data-prev]')!.addEventListener('click', () => { stop(); show(cur - 1); });
    cmp.querySelector('[data-next]')!.addEventListener('click', () => { stop(); show(cur + 1); });
    play.addEventListener('click', () => (timer ? stop() : start()));
    range.addEventListener('input', () => { stop(); show(Number(range.value)); });
    // Arrow keys move through steps when focus is inside the campaign (but not in the slider, which handles its own keys).
    cmp.addEventListener('keydown', (e) => {
      if ((e.target as HTMLElement).matches('input')) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); stop(); show(cur + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); stop(); show(cur - 1); }
    });
    // Tapping a place on the map jumps to the first step that mentions it.
    placeEls.forEach((p) => p.addEventListener('click', () => { const f = Number(p.dataset.first); if (f > 0) { stop(); show(f); } }));
    // Stop auto-play when the map scrolls out of view.
    if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { if (!e.isIntersecting && timer) stop(); }).observe(map);

    ctrl.hidden = false;
    if (phaseBox) phaseBox.hidden = false;
    map.classList.add('is-live');
    cmp.classList.add('is-live');
    show(1, false);
  }

  // ---------- Filters (timeline, people) ----------
  root.querySelectorAll<HTMLElement>('[data-filter]').forEach((group) => {
    const list = root.querySelector<HTMLElement>(`[data-filter-list="${group.dataset.filter}"]`);
    if (!list) return;
    const btns = [...group.querySelectorAll<HTMLButtonElement>('button[data-f]')];
    btns.forEach((b) => b.addEventListener('click', () => {
      btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const f = b.dataset.f;
      list.querySelectorAll<HTMLElement>('[data-k]').forEach((it) => { it.hidden = f !== 'all' && it.dataset.k !== f; });
    }));
    group.hidden = false;
  });

  // ---------- Quiz ----------
  const quiz = root.querySelector<HTMLElement>('[data-quiz]');
  if (quiz) {
    const qs = [...quiz.querySelectorAll<HTMLElement>('[data-q]')];
    const scoreBox = quiz.querySelector<HTMLElement>('[data-score]')!;
    const scoreN = quiz.querySelector<HTMLElement>('[data-score-n]')!;
    const doneN = quiz.querySelector<HTMLElement>('[data-score-done]')!;
    const end = quiz.querySelector<HTMLElement>('[data-end]')!;
    const res = quiz.querySelector<HTMLElement>('[data-res]')!;
    const results = new Map<number, boolean>();
    const update = () => {
      const right = [...results.values()].filter(Boolean).length;
      scoreN.textContent = String(right);
      doneN.textContent = String(results.size);
      if (results.size === qs.length) {
        end.hidden = false;
        const pct = right / qs.length;
        res.textContent = `You scored ${right} out of ${qs.length}. ${pct === 1 ? 'Excellent: full marks.' : pct >= 0.75 ? 'Well done.' : pct >= 0.5 ? 'A good start. Review the parts you missed and try again.' : 'Go back through the lesson, then try again.'}`;
      }
    };
    qs.forEach((q) => {
      const i = Number(q.dataset.q);
      const answer = Number(q.dataset.answer);
      const check = q.querySelector<HTMLButtonElement>('[data-check]')!;
      const fb = q.querySelector<HTMLElement>('[data-fb]')!;
      const why = q.querySelector<HTMLTemplateElement>('[data-why]')!;
      const inputs = [...q.querySelectorAll<HTMLInputElement>('input[type="radio"]')];
      check.hidden = false;
      check.disabled = true;
      inputs.forEach((inp) => inp.addEventListener('change', () => { if (!results.has(i)) check.disabled = false; }));
      check.addEventListener('click', () => {
        const chosen = inputs.find((x) => x.checked);
        if (!chosen || results.has(i)) return;
        const ok = Number(chosen.value) === answer;
        results.set(i, ok);
        inputs.forEach((x) => {
          x.disabled = true;
          const lab = x.closest('.opt')!;
          if (Number(x.value) === answer) lab.classList.add('is-right');
          else if (x === chosen) lab.classList.add('is-wrong');
        });
        fb.innerHTML = '';
        const head = document.createElement('span');
        head.className = `res ${ok ? 'res--ok' : 'res--no'}`;
        head.textContent = ok ? 'Correct.' : 'Not quite.';
        fb.append(head, why.content.cloneNode(true));
        fb.hidden = false;
        check.hidden = true;
        update();
      });
    });
    quiz.querySelector('[data-reset]')!.addEventListener('click', () => {
      results.clear();
      qs.forEach((q) => {
        q.querySelectorAll<HTMLInputElement>('input').forEach((x) => { x.checked = false; x.disabled = false; x.closest('.opt')!.classList.remove('is-right', 'is-wrong'); });
        const check = q.querySelector<HTMLButtonElement>('[data-check]')!; check.hidden = false; check.disabled = true;
        const fb = q.querySelector<HTMLElement>('[data-fb]')!; fb.hidden = true; fb.innerHTML = '';
      });
      end.hidden = true;
      update();
      qs[0].querySelector<HTMLInputElement>('input')?.focus();
    });
    scoreBox.hidden = false;
  }
}

export {};
