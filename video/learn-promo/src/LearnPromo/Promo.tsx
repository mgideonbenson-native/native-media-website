import React from 'react';
import { AbsoluteFill, Img, Sequence, interpolate, Easing, useCurrentFrame, staticFile, random } from 'remotion';
import { loadFont as loadPoppins } from '@remotion/google-fonts/Poppins';
import { loadFont as loadMono } from '@remotion/google-fonts/IBMPlexMono';
import { S, TOTAL, BEAT } from './timing';
import { COPY, STORIES, YEARS, CLIPS, URL, Lang, ClipName, Tap } from './data';

const { fontFamily: POP } = loadPoppins('normal', { weights: ['300', '600', '800', '900'], subsets: ['latin'] });
loadPoppins('italic', { weights: ['300'], subsets: ['latin'] });
const { fontFamily: MONO } = loadMono('normal', { weights: ['500'], subsets: ['latin'] });

const ORANGE = '#E8752A';
const BLACK = '#0B0B0C';
const CREAM = '#EFEAE0';
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const p = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], { ...clamp, easing: ease });

type Tone = 'dark' | 'cream' | 'orange' | 'none';
const BG: Record<Tone, string> = { dark: BLACK, cream: CREAM, orange: ORANGE, none: '#fff' };
const INK: Record<Tone, string> = { dark: '#fff', cream: BLACK, orange: BLACK, none: BLACK };

// ---------- type ----------
// A whole line rising out of a mask.
const Line: React.FC<{ text: string; at?: number; size: number; weight?: number; italic?: boolean; color?: string; align?: 'left' | 'center'; spacing?: string }> = ({ text, at = 0, size, weight = 900, italic, color = '#fff', align = 'center', spacing = '-0.03em' }) => {
  const f = useCurrentFrame(); const t = p(f, at, at + 12);
  return (
    <div style={{ overflow: 'hidden', paddingBottom: size * 0.12, textAlign: align }}>
      <div style={{ transform: `translateY(${(1 - t) * 115}%)`, fontFamily: POP, fontWeight: weight, fontStyle: italic ? 'italic' : 'normal', fontSize: size, lineHeight: 1.02, color, letterSpacing: italic ? '-0.01em' : spacing, whiteSpace: 'nowrap' }}>{text}</div>
    </div>
  );
};
// Letter-by-letter rise for the big words.
const Letters: React.FC<{ text: string; at?: number; size: number; color?: string; stagger?: number }> = ({ text, at = 0, size, color = '#fff', stagger = 1.5 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: 'flex', justifyContent: 'center', overflow: 'hidden', paddingBottom: size * 0.1, fontFamily: POP, fontWeight: 900, fontSize: size, lineHeight: 1.02, color, letterSpacing: '-0.035em' }}>
      {[...text].map((c, i) => <span key={i} style={{ display: 'inline-block', whiteSpace: 'pre', transform: `translateY(${(1 - p(f, at + i * stagger, at + i * stagger + 11)) * 112}%)` }}>{c}</span>)}
    </div>
  );
};
const Mono: React.FC<{ children: React.ReactNode; size?: number; color?: string; at?: number; style?: React.CSSProperties }> = ({ children, size = 26, color = 'rgba(255,255,255,0.7)', at = 0, style }) => {
  const f = useCurrentFrame();
  return <div style={{ fontFamily: MONO, fontWeight: 500, fontSize: size, letterSpacing: '0.12em', color, opacity: interpolate(f, [at, at + 6], [0, 1], clamp), ...style }}>{children}</div>;
};
const fitSize = (text: string, max: number, width = 960) => Math.min(max, width / (text.length * 0.66));

// ---------- screen captures ----------
const pad = (n: number) => String(n).padStart(4, '0');
const Clip: React.FC<{ name: ClipName; lang: Lang; offset?: number }> = ({ name, lang, offset = 0 }) => {
  const f = useCurrentFrame(); const c = CLIPS[name];
  const l = (c.langs as string[]).includes(lang) ? lang : 'en';
  const i = Math.max(0, Math.min(c.frames - 1, f + offset));
  return <Img src={staticFile(`learn-promo/cap/${name}-${l}/${pad(i)}.jpg`)} style={{ width: '100%', height: '100%', display: 'block' }} />;
};
// A finger tap (ripple) or drag, drawn over the screen in its own CSS px.
const Taps: React.FC<{ taps: Tap[]; k: number; offset?: number }> = ({ taps, k, offset = 0 }) => {
  const f = useCurrentFrame() + offset;
  return (
    <>
      {taps.map((t, i) => {
        const len = t.len ?? 0; const d = f - t.at;
        if (d < -6 || d > len + 16) return null;
        const pre = interpolate(d, [-6, 0], [0, 1], clamp);
        const x = t.x2 !== undefined ? interpolate(d, [0, len], [t.x, t.x2], { ...clamp, easing: Easing.inOut(Easing.quad) }) : t.x;
        const out = interpolate(d, [len, len + 16], [1, 0], clamp);
        const ring = interpolate(d - len, [0, 14], [0.4, 2.2], clamp);
        return (
          <React.Fragment key={i}>
            <div style={{ position: 'absolute', left: x * k - 30, top: t.y * k - 30, width: 60, height: 60, borderRadius: '50%', background: 'rgba(255,255,255,0.85)', border: `5px solid ${ORANGE}`, opacity: Math.min(pre, out), transform: `scale(${0.7 + 0.3 * pre})` }} />
            {d >= len && <div style={{ position: 'absolute', left: x * k - 30, top: t.y * k - 30, width: 60, height: 60, borderRadius: '50%', border: `4px solid ${ORANGE}`, opacity: out, transform: `scale(${ring})` }} />}
          </React.Fragment>
        );
      })}
    </>
  );
};
const Phone: React.FC<{ name: ClipName; lang: Lang; width: number; x: number; y: number; rot?: number; offset?: number; style?: React.CSSProperties }> = ({ name, lang, width, x, y, rot = 0, offset = 0, style }) => {
  const k = width / 390; const h = width * (844 / 390); const bz = width * 0.035;
  return (
    <div style={{ position: 'absolute', left: x - bz, top: y - bz, width: width + bz * 2, height: h + bz * 2, borderRadius: width * 0.14, background: '#141416', boxShadow: '0 0 0 2px #2c2c30, 0 40px 90px rgba(0,0,0,0.45)', transform: `rotate(${rot}deg)`, ...style }}>
      <div style={{ position: 'absolute', left: bz, top: bz, width, height: h, borderRadius: width * 0.11, overflow: 'hidden', background: '#000' }}>
        <Clip name={name} lang={lang} offset={offset} />
        <Taps taps={CLIPS[name].taps} k={k} offset={offset} />
      </div>
    </div>
  );
};

// ---------- frame furniture (HUD) ----------
const TONES: [number, Tone][] = [
  [S.init.from, 'dark'], [S.hook.from, 'dark'], [S.verbs.from, 'orange'], [S.stories.from, 'cream'], [S.map.from, 'dark'], [S.adwa.from, 'dark'],
  [S.musa.from, 'dark'], [S.inside.from, 'cream'], [S.sourced.from, 'dark'], [S.free.from, 'orange'], [S.cta.from, 'dark'], [S.logo.from, 'none'],
];
const toneAt = (f: number): { t: Tone; ch: number } => { let ch = 0; for (let i = 0; i < TONES.length; i++) if (f >= TONES[i][0]) ch = i; return { t: TONES[ch][1], ch }; };
const tc = (f: number) => { const s = Math.floor(f / 30); return `00:00:${String(s).padStart(2, '0')}:${String(f % 30).padStart(2, '0')}`; };

const Hud: React.FC<{ lang: Lang }> = ({ lang }) => {
  const f = useCurrentFrame(); const { t, ch } = toneAt(f);
  if (t === 'none') return null;
  const ink = t === 'dark' ? 'rgba(255,255,255,0.62)' : 'rgba(11,11,12,0.66)';
  const fill = t === 'orange' ? BLACK : ORANGE;
  const n = TONES.length; const label = `${String(ch + 1).padStart(2, '0')}/${String(n).padStart(2, '0')} ${COPY[lang].chapters[ch]}`;
  const corner = (l: number, tp: number, r: number) => <div style={{ position: 'absolute', left: l, top: tp, width: 26, height: 26, borderTop: tp < 900 ? `2px solid ${ink}` : undefined, borderBottom: tp > 900 ? `2px solid ${ink}` : undefined, borderLeft: r === 0 ? `2px solid ${ink}` : undefined, borderRight: r === 1 ? `2px solid ${ink}` : undefined }} />;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {corner(36, 36, 0)}{corner(1018, 36, 1)}{corner(36, 1858, 0)}{corner(1018, 1858, 1)}
      <div style={{ position: 'absolute', left: 80, right: 80, top: 62, display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 22, letterSpacing: '0.14em', color: ink }}>
        <span>NATIVE MEDIA · LEARN</span><span>{tc(f)}</span>
      </div>
      <div style={{ position: 'absolute', left: 80, right: 80, top: 1792 }}>
        <div style={{ position: 'relative', height: 2, background: ink, opacity: 0.5 }} />
        <div style={{ position: 'absolute', top: -1, left: 0, height: 4, width: `${(f / TOTAL) * 100}%`, background: fill }} />
        {Array.from({ length: n + 1 }).map((_, i) => <div key={i} style={{ position: 'absolute', top: -7, left: `${(i / n) * 100}%`, width: 2, height: 16, background: ink }} />)}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 22, fontFamily: MONO, fontSize: 22, letterSpacing: '0.14em', color: ink }}>
          <span>{label}</span><span><span style={{ color: fill }}>●</span> {lang === 'sw' ? 'BURE' : 'FREE'}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Grain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 60%, rgba(0,0,0,0.28) 100%)' }} />
      <svg width="1080" height="1920" style={{ position: 'absolute', opacity: 0.08, mixBlendMode: 'overlay' }}>
        <filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={Math.floor(random(f) * 1000)} /></filter>
        <rect width="100%" height="100%" filter="url(#g)" />
      </svg>
    </AbsoluteFill>
  );
};
const Bg: React.FC<{ tone: Tone; children?: React.ReactNode }> = ({ tone, children }) => <AbsoluteFill style={{ background: BG[tone], overflow: 'hidden' }}>{children}</AbsoluteFill>;
const Col: React.FC<{ top: number; children: React.ReactNode; align?: 'center' | 'flex-start'; left?: number }> = ({ top, children, align = 'center', left = 60 }) => (
  <div style={{ position: 'absolute', top, left, right: 60, display: 'flex', flexDirection: 'column', alignItems: align }}>{children}</div>
);

// ---------- scenes ----------
const Init: React.FC<{ lang: Lang }> = ({ lang }) => {
  const f = useCurrentFrame(); const c = COPY[lang];
  const yi = Math.min(YEARS.length - 1, Math.floor(f / 11));
  const draw = p(f, 0, 22); const ang = f * 0.09 - Math.PI / 2;
  const typed = c.init.slice(0, Math.floor(f * 1.1));
  return (
    <Bg tone="dark">
      <div style={{ position: 'absolute', top: 250, width: '100%', textAlign: 'center', fontFamily: POP, fontWeight: 900, fontSize: 400, letterSpacing: '-0.05em', color: 'rgba(255,255,255,0.07)' }}>{YEARS[yi]}</div>
      <svg width="1080" height="1920" style={{ position: 'absolute' }}>
        <line x1="540" y1="560" x2="540" y2="1300" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
        <line x1="200" y1="930" x2="880" y2="930" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
        <circle cx="540" cy="930" r="200" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="3" strokeDasharray={1257} strokeDashoffset={1257 * (1 - draw)} transform="rotate(-90 540 930)" />
        <circle cx={540 + 200 * Math.cos(ang)} cy={930 + 200 * Math.sin(ang)} r="16" fill={ORANGE} opacity={draw} />
        <circle cx="540" cy="930" r="9" fill={ORANGE} opacity={draw} />
      </svg>
      <div style={{ position: 'absolute', top: 1190, width: '100%', textAlign: 'center', fontFamily: MONO, fontSize: 30, letterSpacing: '0.12em', color: '#fff' }}>
        {typed}<span style={{ display: 'inline-block', width: 18, height: 32, marginLeft: 6, background: ORANGE, opacity: Math.floor(f / 6) % 2 ? 0 : 1, verticalAlign: 'middle' }} />
      </div>
    </Bg>
  );
};

const Hook: React.FC<{ lang: Lang }> = ({ lang }) => {
  const f = useCurrentFrame(); const c = COPY[lang];
  return (
    <Bg tone="dark">
      <Col top={740}>
        <Line text={c.hookSmall} at={1} size={84} weight={300} italic />
        <Letters text={c.hookBig} at={14} size={fitSize(c.hookBig, 150)} />
        <div style={{ width: 120, height: 12, marginTop: 26, background: ORANGE, transform: `scaleX(${p(f, 30, 40)})` }} />
      </Col>
    </Bg>
  );
};

const Verbs: React.FC<{ lang: Lang }> = ({ lang }) => {
  const f = useCurrentFrame(); const c = COPY[lang];
  const vi = Math.floor(f / BEAT);
  if (vi < 4) {
    const word = c.verbs[vi]; const lf = f - vi * BEAT; const k = p(lf, 0, 6);
    return (
      <Bg tone="orange">
        <svg width="1080" height="1920" style={{ position: 'absolute' }}><circle cx="540" cy="930" r={330 + vi * 18} fill="none" stroke="rgba(11,11,12,0.3)" strokeWidth="2" /></svg>
        <Mono size={24} color="rgba(11,11,12,0.75)" style={{ position: 'absolute', left: 90, top: 760 }}>{`${lang === 'sw' ? 'KITENDO' : 'VERB'} 0${vi + 1} / 04`}</Mono>
        <div style={{ position: 'absolute', top: 800, width: '100%', textAlign: 'center', fontFamily: POP, fontWeight: 900, fontSize: fitSize(word, 250), letterSpacing: '-0.045em', color: BLACK, transform: `scale(${1.18 - 0.18 * k})`, opacity: 0.3 + 0.7 * k }}>{word}</div>
        <Mono size={24} color="rgba(11,11,12,0.75)" style={{ position: 'absolute', right: 90, top: 1110, textAlign: 'right' }}>{COPY[lang].count[1].toUpperCase()}</Mono>
      </Bg>
    );
  }
  return (
    <Bg tone="orange">
      <Col top={780}>
        <Line text={c.endSmall} at={60} size={84} weight={300} italic color={BLACK} />
        <Letters text={c.endBig} at={66} size={fitSize(c.endBig, 200)} color={BLACK} />
      </Col>
    </Bg>
  );
};

const Stories: React.FC<{ lang: Lang }> = ({ lang }) => {
  const f = useCurrentFrame(); const c = COPY[lang];
  const n = Math.round(interpolate(f, [0, 18], [0, 7], { ...clamp, easing: Easing.out(Easing.quad) }));
  return (
    <Bg tone="cream">
      <div style={{ position: 'absolute', left: 90, top: 250, display: 'flex', alignItems: 'flex-end', gap: 36 }}>
        <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 400, lineHeight: 0.8, letterSpacing: '-0.06em', color: BLACK }}>{n}</div>
        <div style={{ paddingBottom: 8 }}>
          <Line text={c.count[0]} at={6} size={58} weight={800} color={BLACK} align="left" spacing="-0.02em" />
          <Line text={c.count[1]} at={10} size={52} weight={300} italic color={BLACK} align="left" />
        </div>
      </div>
      {STORIES[lang].map(([name, yr], i) => {
        const at = 18 + i * 6; const t = p(f, at, at + 9); const hi = i === 0;
        return (
          <div key={name} style={{ position: 'absolute', left: 90, right: 90, top: 640 + i * 112, height: 92, borderRadius: 46, border: `3px solid ${BLACK}`, background: hi ? ORANGE : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', opacity: t, transform: `translateX(${(1 - t) * 80}px)` }}>
            <span style={{ fontFamily: POP, fontWeight: 600, fontSize: 42, color: BLACK }}>{name}{hi && <span style={{ fontFamily: MONO, fontSize: 22, letterSpacing: '0.14em', marginLeft: 18, verticalAlign: 'middle', padding: '4px 10px', border: `2px solid ${BLACK}` }}>{lang === 'sw' ? 'MPYA' : 'NEW'}</span>}</span>
            <span style={{ fontFamily: MONO, fontSize: 30, color: BLACK }}>{yr}</span>
          </div>
        );
      })}
    </Bg>
  );
};

const PhoneScene: React.FC<{ lang: Lang; clip: ClipName; small: string; big: string; tag?: string; offset?: number }> = ({ lang, clip, small, big, tag, offset = 0 }) => {
  const f = useCurrentFrame(); const rise = p(f, 0, 14);
  return (
    <Bg tone="dark">
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 75%, rgba(232,117,42,0.22) 0%, rgba(0,0,0,0) 55%)' }} />
      <Col top={250}>
        {tag && <Mono at={2} size={24} style={{ marginBottom: 18 }}><span style={{ color: ORANGE }}>●</span> {tag}</Mono>}
        <Line text={small} at={3} size={64} weight={300} italic />
        <Line text={big} at={8} size={fitSize(big, 92)} />
      </Col>
      <Phone name={clip} lang={lang} width={560} x={260} y={600} offset={offset} style={{ transform: `translateY(${(1 - rise) * 1100}px)` }} />
    </Bg>
  );
};

const Adwa: React.FC<{ lang: Lang }> = ({ lang }) => {
  const f = useCurrentFrame(); const c = COPY[lang]; const s = 1.08 - 0.06 * (f / 90);
  return (
    <Bg tone="dark">
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <div style={{ position: 'absolute', left: 0, top: (1920 - 1080 * (844 / 390)) / 2, width: 1080, height: 1080 * (844 / 390) }}><Clip name="adwa-clean" lang={lang} /></div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.35) 32%, rgba(0,0,0,0) 48%)' }} />
      <Col top={250}>
        <Mono at={2} size={24} color="#fff" style={{ marginBottom: 18 }}><span style={{ color: ORANGE }}>●</span> {c.adwaTag}</Mono>
        <Line text={c.adwa[0]} at={4} size={84} weight={800} />
        <Line text={c.adwa[1]} at={9} size={84} weight={300} italic />
      </Col>
    </Bg>
  );
};

const Inside: React.FC<{ lang: Lang }> = ({ lang }) => {
  const f = useCurrentFrame(); const c = COPY[lang];
  const a = p(f, 0, 12); const b = p(f, 6, 18);
  return (
    <Bg tone="cream">
      <Col top={250}>
        <Line text={c.inside[0]} at={2} size={110} color={BLACK} />
        <Line text={c.inside[1]} at={7} size={110} weight={300} italic color={BLACK} />
      </Col>
      <Phone name="liberation" lang={lang} width={400} x={95} y={700} rot={-6} style={{ transform: `rotate(-6deg) translateY(${(1 - a) * 1000}px)` }} />
      <Phone name="majimaji" lang={lang} width={400} x={585} y={760} rot={6} style={{ transform: `rotate(6deg) translateY(${(1 - b) * 1000}px)` }} />
    </Bg>
  );
};

const Card: React.FC<{ text: string; at: number; bg: string; color: string; top: number; rot: number }> = ({ text, at, bg, color, top, rot }) => {
  const f = useCurrentFrame(); const t = p(f, at, at + 10);
  return (
    <div style={{ position: 'absolute', left: 430, width: 590, top, padding: '34px 38px', borderRadius: 26, background: bg, color, fontFamily: POP, fontWeight: 800, fontSize: 54, lineHeight: 1.1, letterSpacing: '-0.02em', boxShadow: '0 30px 60px rgba(0,0,0,0.4)', opacity: t, transform: `translateX(${(1 - t) * 160}px) rotate(${rot * t}deg) scale(${0.92 + 0.08 * t})` }}>{text}</div>
  );
};
const Sourced: React.FC<{ lang: Lang }> = ({ lang }) => {
  const f = useCurrentFrame(); const c = COPY[lang]; const rise = p(f, 0, 12);
  return (
    <Bg tone="dark">
      <Mono at={2} size={24} style={{ position: 'absolute', left: 90, top: 250 }}><span style={{ color: ORANGE }}>●</span> {lang === 'sw' ? 'CHANZO · KILA HATUA' : 'SOURCE · EVERY STEP'}</Mono>
      <Phone name="musa-source" lang={lang} width={540} x={80} y={340} offset={-6} style={{ transform: `translateY(${(1 - rise) * 1100}px)` }} />
      <Card text={c.sourced} at={38} bg="#fff" color={BLACK} top={1090} rot={-3} />
      <Card text={c.debated} at={52} bg={ORANGE} color={BLACK} top={1320} rot={2} />
    </Bg>
  );
};

const Free: React.FC<{ lang: Lang }> = ({ lang }) => {
  const f = useCurrentFrame(); const c = COPY[lang];
  const row = c.marquee.join(' • ') + ' • ';
  const t = p(f, 6, 16);
  return (
    <Bg tone="orange">
      {Array.from({ length: 8 }).map((_, i) => {
        const dark = i % 2 === 0; const dir = dark ? -1 : 1; const x = -600 + dir * f * 9 - i * 140;
        return (
          <div key={i} style={{ position: 'absolute', top: 150 + i * 200, left: 0, height: 190, width: 1080, overflow: 'hidden', background: dark ? BLACK : 'transparent' }}>
            <div style={{ position: 'absolute', left: x, top: 8, whiteSpace: 'nowrap', fontFamily: POP, fontWeight: dark ? 900 : 300, fontStyle: dark ? 'normal' : 'italic', fontSize: 150, lineHeight: 1.1, letterSpacing: '-0.03em', color: dark ? ORANGE : BLACK }}>{row + row + row}</div>
          </div>
        );
      })}
      <div style={{ position: 'absolute', left: 90, right: 90, top: 780, padding: '44px 48px', borderRadius: 30, background: '#fff', boxShadow: '0 30px 70px rgba(0,0,0,0.35)', opacity: t, transform: `scale(${0.9 + 0.1 * t})` }}>
        <div style={{ fontFamily: POP, fontWeight: 800, fontSize: 56, lineHeight: 1.12, letterSpacing: '-0.02em', color: BLACK }}>{c.free[0]}</div>
        <div style={{ fontFamily: POP, fontWeight: 300, fontStyle: 'italic', fontSize: 50, lineHeight: 1.2, color: BLACK, marginTop: 8 }}>{c.free[1]}</div>
      </div>
    </Bg>
  );
};

const Cta: React.FC<{ lang: Lang }> = ({ lang }) => {
  const f = useCurrentFrame(); const c = COPY[lang];
  return (
    <Bg tone="dark">
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 42%, rgba(232,117,42,0.2) 0%, rgba(0,0,0,0) 50%)' }} />
      <Col top={560}>
        <div style={{ display: 'flex', alignItems: 'flex-end' }}>
          <Letters text="LEARN" at={0} size={250} />
          <div style={{ width: 52, height: 52, borderRadius: '50%', background: ORANGE, marginLeft: 10, marginBottom: 58, transform: `scale(${p(f, 10, 18)})` }} />
        </div>
        <Line text="African Intelligence" at={10} size={76} weight={300} italic />
        <div style={{ width: 760, height: 2, background: 'rgba(255,255,255,0.35)', margin: '34px 0', transform: `scaleX(${p(f, 16, 30)})` }} />
        <div style={{ opacity: p(f, 22, 30), padding: '22px 46px', borderRadius: 60, border: '3px solid #fff', fontFamily: POP, fontWeight: 600, fontSize: 48, color: '#fff', letterSpacing: '-0.01em' }}>{URL}</div>
        <div style={{ opacity: p(f, 30, 38), transform: `translateY(${(1 - p(f, 30, 38)) * 30}px)`, marginTop: 30, padding: '24px 56px', borderRadius: 60, background: ORANGE, fontFamily: POP, fontWeight: 800, fontSize: 46, color: BLACK, letterSpacing: '0.02em' }}>{c.cta} →</div>
      </Col>
    </Bg>
  );
};

const Logo: React.FC = () => {
  const f = useCurrentFrame(); const t = p(f, 2, 18);
  return (
    <AbsoluteFill style={{ background: '#fff', alignItems: 'center', justifyContent: 'center' }}>
      <Img src={staticFile('learn-promo/logo.png')} style={{ width: 560, opacity: t, transform: `scale(${0.94 + 0.06 * t})` }} />
    </AbsoluteFill>
  );
};

export const LearnPromo: React.FC<{ lang: Lang }> = ({ lang }) => {
  const c = COPY[lang];
  const seq = (k: keyof typeof S, el: React.ReactNode) => <Sequence from={S[k].from} durationInFrames={S[k].dur} name={k}>{el}</Sequence>;
  return (
    <AbsoluteFill style={{ background: BLACK }}>
      {seq('init', <Init lang={lang} />)}
      {seq('hook', <Hook lang={lang} />)}
      {seq('verbs', <Verbs lang={lang} />)}
      {seq('stories', <Stories lang={lang} />)}
      {seq('map', <PhoneScene lang={lang} clip="landing" small={c.mapSmall} big={c.mapBig} />)}
      {seq('adwa', <Adwa lang={lang} />)}
      {seq('musa', <PhoneScene lang={lang} clip="musa-journey" small={c.musa[0]} big={c.musa[1]} tag={c.musaTag} />)}
      {seq('inside', <Inside lang={lang} />)}
      {seq('sourced', <Sourced lang={lang} />)}
      {seq('free', <Free lang={lang} />)}
      {seq('cta', <Cta lang={lang} />)}
      {seq('logo', <Logo />)}
      <Hud lang={lang} />
      <Grain />
    </AbsoluteFill>
  );
};
