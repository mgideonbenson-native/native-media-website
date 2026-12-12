// Frame-exact screen captures of the live site for the Learn promo.
// Usage: node capture/capture.cjs <clipName|all> [baseUrl]
// Writes JPGs to public/learn-promo/cap/<clip>-<lang>/0000.jpg ...
// How it works: page time (performance.now, requestAnimationFrame and CSS/Web
// animations) runs on a virtual clock that only moves when we step it, so every
// frame is exactly 1/30 s apart however slow the screenshot is.
const path = require('path');
const fs = require('fs');
let pw; try { pw = require('playwright'); } catch { pw = require('/opt/node22/lib/node_modules/playwright'); }

const BASE = process.argv[3] || 'http://localhost:4597';
const OUT = path.join(__dirname, '..', 'public', 'learn-promo', 'cap');
const DT = 1000 / 30;
const W = 390, H = 844;

const CLOCK = `(() => {
  const rpn = performance.now.bind(performance);
  const rRAF = window.requestAnimationFrame.bind(window);
  const rCAF = window.cancelAnimationFrame.bind(window);
  let frozen = false, vt = 0, q = [], id = 1e6;
  performance.now = () => (frozen ? vt : rpn());
  window.requestAnimationFrame = (cb) => { if (!frozen) return rRAF(cb); const i = ++id; q.push([i, cb]); return i; };
  window.cancelAnimationFrame = (i) => { q = q.filter((x) => x[0] !== i); rCAF(i); };
  window.__freeze = () => { vt = rpn(); frozen = true; };
  window.__step = (dt) => {
    vt += dt;
    for (const a of document.getAnimations()) { if (a.playState === 'running' || a.playState === 'paused') { a.pause(); a.currentTime = (a.currentTime || 0) + dt; } }
    const cur = q; q = []; for (const [, cb] of cur) { try { cb(vt); } catch (e) { console.error(e); } }
  };
})();`;

const HIDE_WA = 'a[href*="wa.me"]{display:none!important} *{caret-color:transparent!important}';
const HIDE_UI = '.hud,.cap,.drag3,.srcpop{display:none!important}';

async function open(browser, lang, url, extraCss = '') {
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await ctx.addInitScript(CLOCK);
  await ctx.addInitScript(`try { localStorage.setItem('nm-story-lang', '${lang}'); localStorage.setItem('nm-lang', '${lang}'); } catch {}`);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => console.error('pageerror', e.message));
  await page.goto(BASE + url, { waitUntil: 'networkidle' });
  await page.addStyleTag({ content: HIDE_WA + extraCss });
  const cdp = await ctx.newCDPSession(page);
  return { ctx, page, cdp };
}

const click = (page, sel) => page.evaluate((s) => { const el = document.querySelector(s); if (!el) throw new Error('missing ' + s); el.click(); el.blur(); }, sel);
// Real-time wait (before freezing) so the 3D scene, textures and camera settle.
const settle = (page, ms) => page.waitForTimeout(ms);

async function record(page, cdp, dir, frames, perFrame) {
  fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  await page.evaluate(() => window.__freeze());
  for (let i = 0; i < frames; i++) {
    if (perFrame) await perFrame(i);
    await page.evaluate((dt) => window.__step(dt), DT);
    const sy = await page.evaluate(() => window.scrollY);
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 88, clip: { x: 0, y: sy, width: W, height: H, scale: 2 } });
    fs.writeFileSync(path.join(dir, String(i).padStart(4, '0') + '.jpg'), Buffer.from(data, 'base64'));
  }
  console.log('wrote', dir, frames);
}

// Go to story step n (0-based) the way a reader would: Begin, then Next n times.
async function toStep(page, n) {
  await click(page, '[data-begin]'); await settle(page, 1500);
  for (let i = 0; i < n; i++) { await click(page, '[data-next]'); await settle(page, 250); }
  await settle(page, 3500);
}
// Go Next until a selector becomes visible (e.g. an interactive moment).
async function toVisible(page, sel, max = 30) {
  await click(page, '[data-begin]'); await settle(page, 1500);
  for (let i = 0; i < max; i++) {
    if (await page.evaluate((s) => { const e = document.querySelector(s); return !!e && !e.hidden && !!e.offsetParent; }, sel)) { await settle(page, 3500); return; }
    await click(page, '[data-next]'); await settle(page, 300);
  }
  throw new Error('never visible: ' + sel);
}

const CLIPS = {
  landing: { langs: ['en'], frames: 90, async run(b, lang, dir) {
    const { ctx, page, cdp } = await open(b, lang, '/learn/');
    await page.evaluate(() => { const m = document.querySelector('[data-pin-s]').closest('section') || document.querySelector('[data-pin-s]'); m.scrollIntoView({ block: 'center' }); });
    await settle(page, 1500);
    await record(page, cdp, dir, this.frames, async (i) => {
      if (i === 24) await click(page, ".pin[data-pin-s='mali-empire']");
      if (i === 60) await click(page, ".pin[data-pin-s='adwa']");
    });
    await ctx.close();
  } },
  'adwa-clean': { langs: ['en', 'sw'], frames: 90, async run(b, lang, dir) {
    const { ctx, page, cdp } = await open(b, lang, '/learn/battle-of-adwa/', HIDE_UI);
    await toStep(page, 16);
    await record(page, cdp, dir, this.frames, async (i) => { if (i === 1) await click(page, '[data-next]'); });
    await ctx.close();
  } },
  'musa-journey': { langs: ['en', 'sw'], frames: 90, async run(b, lang, dir) {
    const { ctx, page, cdp } = await open(b, lang, '/learn/mansa-musa/');
    await toVisible(page, '[data-ia="journey"]');
    await record(page, cdp, dir, this.frames, async (i) => {
      const v = Math.round(Math.min(100, Math.max(0, (i - 8) * 1.4)));
      await page.evaluate((val) => { const r = [...document.querySelectorAll('[data-gather-range]')].find((x) => x.offsetParent); if (!r) throw new Error('no visible range'); r.value = String(val); r.dispatchEvent(new Event('input', { bubbles: true })); }, v);
    });
    await ctx.close();
  } },
  'musa-source': { langs: ['en', 'sw'], frames: 90, async run(b, lang, dir) {
    const { ctx, page, cdp } = await open(b, lang, '/learn/mansa-musa/');
    await toStep(page, 14);
    await record(page, cdp, dir, this.frames, async (i) => {
      if (i === 1) await click(page, '[data-next]');
      if (i === 36) await click(page, '[data-src-toggle]');
    });
    await ctx.close();
  } },
  liberation: { langs: ['en', 'sw'], frames: 60, async run(b, lang, dir) {
    const { ctx, page, cdp } = await open(b, lang, '/learn/dar-es-salaam-capital-of-liberation/');
    await toStep(page, 2);
    await record(page, cdp, dir, this.frames, async (i) => { if (i === 6) await click(page, '[data-next]'); });
    await ctx.close();
  } },
  majimaji: { langs: ['en', 'sw'], frames: 60, async run(b, lang, dir) {
    const { ctx, page, cdp } = await open(b, lang, '/learn/maji-maji-war/');
    await toStep(page, 2);
    await record(page, cdp, dir, this.frames, async (i) => { if (i === 6) await click(page, '[data-next]'); });
    await ctx.close();
  } },
};

(async () => {
  const which = process.argv[2] || 'all';
  const names = which === 'all' ? Object.keys(CLIPS) : which.split(',');
  const b = await pw.chromium.launch();
  for (const n of names) {
    const c = CLIPS[n]; if (!c) throw new Error('unknown clip ' + n);
    for (const lang of c.langs) await c.run(b, lang, path.join(OUT, `${n}-${lang}`));
  }
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
