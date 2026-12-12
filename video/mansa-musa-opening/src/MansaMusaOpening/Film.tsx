import React from 'react';
import { AbsoluteFill, Img, Sequence, interpolate, Easing, useCurrentFrame, staticFile, random } from 'remotion';
import { loadFont as loadPoppins } from '@remotion/google-fonts/Poppins';
import { loadFont as loadMono } from '@remotion/google-fonts/IBMPlexMono';
import { S } from './timing';
import { MAP, PLACES, ROUTE, FACTS, CREDIT, Tag } from './data';

const { fontFamily: POP } = loadPoppins('normal', { weights: ['400', '600', '800', '900'], subsets: ['latin'] });
const { fontFamily: MONO } = loadMono('normal', { weights: ['500'], subsets: ['latin'] });
const ORANGE = '#E8752A';
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

// ---------- kit pieces (to move into src/_kit later) ----------
const Fade: React.FC<{ dur: number; inF?: number; outF?: number; children: React.ReactNode }> = ({ dur, inF = 14, outF = 14, children }) => {
  const f = useCurrentFrame();
  const o = Math.min(interpolate(f, [0, inF], [0, 1], clamp), interpolate(f, [dur - outF, dur], [1, 0], clamp));
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

// A still with a slow push and sideways drift (parallax feel), one matched grade.
const Plate: React.FC<{ src: string; dur: number; from?: number; to?: number; dx?: number }> = ({ src, dur, from = 1.12, to = 1.02, dx = -30 }) => {
  const f = useCurrentFrame(); const t = interpolate(f, [0, dur], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ overflow: 'hidden', background: '#000' }}>
      <Img src={staticFile(src)} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${from + (to - from) * t}) translateX(${dx * t}px)`, filter: 'saturate(0.92) contrast(1.06) brightness(0.92)' }} />
    </AbsoluteFill>
  );
};

const Scrim: React.FC<{ side: 'left' | 'bottom'; strength?: number }> = ({ side, strength = 0.75 }) => (
  <AbsoluteFill style={{ background: side === 'left' ? `linear-gradient(90deg, rgba(0,0,0,${strength}) 0%, rgba(0,0,0,0) 62%)` : `linear-gradient(0deg, rgba(0,0,0,${strength}) 0%, rgba(0,0,0,0) 55%)` }} />
);

// Masked letter rise.
const Rise: React.FC<{ text: string; delay?: number; size: number; weight?: number; color?: string; stagger?: number; spacing?: string }> = ({ text, delay = 0, size, weight = 900, color = '#fff', stagger = 2, spacing = '-0.02em' }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: 'flex', overflow: 'hidden', fontFamily: POP, fontWeight: weight, fontSize: size, lineHeight: 1.05, color, letterSpacing: spacing, paddingBottom: size * 0.08 }}>
      {[...text].map((c, i) => {
        const p = interpolate(f, [delay + i * stagger, delay + i * stagger + 18], [0, 1], { ...clamp, easing: ease });
        return <span key={i} style={{ display: 'inline-block', transform: `translateY(${(1 - p) * 110}%)`, whiteSpace: 'pre' }}>{c}</span>;
      })}
    </div>
  );
};

// Evidence stamp: the tag decides the look (house rule).
const Stamp: React.FC<{ tag: Tag; label: string; delay?: number }> = ({ tag, label, delay = 0 }) => {
  const f = useCurrentFrame(); const o = interpolate(f, [delay, delay + 10], [0, 1], clamp);
  const style: Record<Tag, React.CSSProperties> = {
    verified: { color: '#fff', border: '1.5px solid #fff' },
    talks: { color: 'rgba(255,255,255,0.6)', border: '1px dashed rgba(255,255,255,0.5)' },
    illustrative: { color: '#9b9b95', border: '1px solid #9b9b95' },
  };
  return <span style={{ ...style[tag], opacity: o, fontFamily: MONO, fontSize: 19, letterSpacing: '0.16em', padding: '6px 12px', textTransform: 'uppercase', display: 'inline-block' }}>{label}</span>;
};

const Src: React.FC<{ text: string; delay?: number }> = ({ text, delay = 0 }) => {
  const f = useCurrentFrame();
  return <div style={{ fontFamily: MONO, fontSize: 17, color: 'rgba(255,255,255,0.62)', letterSpacing: '0.04em', opacity: interpolate(f, [delay, delay + 12], [0, 1], clamp) }}>{text}</div>;
};

const Grain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)' }} />
      <svg width="1920" height="1080" style={{ position: 'absolute', opacity: 0.07, mixBlendMode: 'overlay' }}>
        <filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={Math.floor(random(f) * 1000)} /></filter>
        <rect width="100%" height="100%" filter="url(#g)" />
      </svg>
    </AbsoluteFill>
  );
};

// ---------- scenes ----------
const Opening: React.FC = () => {
  const f = useCurrentFrame();
  const yearOut = interpolate(f, [70, 84], [1, 0], clamp);
  return (
    <Fade dur={S.open.dur} inF={24}>
      <Plate src="mansa-musa/caravan.jpg" dur={S.open.dur} dx={-50} />
      <Scrim side="left" strength={0.8} />
      <AbsoluteFill style={{ padding: '0 140px', justifyContent: 'center' }}>
        <div style={{ opacity: yearOut, position: 'absolute', top: 430, left: 140 }}>
          <Rise text={FACTS.year.text} size={190} delay={12} stagger={4} />
        </div>
        <div style={{ position: 'absolute', top: 360, left: 140 }}>
          <Sequence from={84} layout="none">
            <Rise text="MANSA" size={170} stagger={2} />
            <Rise text="MUSA" size={170} delay={6} stagger={2} color={ORANGE} />
            <div style={{ height: 18 }} />
            <Rise text={FACTS.ruler.text} size={40} weight={600} delay={26} stagger={0.6} spacing="0" />
          </Sequence>
        </div>
      </AbsoluteFill>
      <div style={{ position: 'absolute', left: 140, bottom: 70 }}><Src text={`${FACTS.ruler.src} · ${CREDIT}`} delay={110} /></div>
    </Fade>
  );
};

const W = 1920, H = Math.round((1920 * 1597) / 4096); // map.jpg is 4096×1597
const mx = (lon: number) => ((lon - MAP.lon0) / (MAP.lon1 - MAP.lon0)) * W;
const my = (lat: number) => ((MAP.lat1 - lat) / (MAP.lat1 - MAP.lat0)) * H;
const segs = ROUTE.slice(1).map((p, i) => Math.hypot(mx(p[0]) - mx(ROUTE[i][0]), my(p[1]) - my(ROUTE[i][1])));
const LEN = segs.reduce((a, b) => a + b, 0);
const cum = segs.reduce<number[]>((a, s) => [...a, a[a.length - 1] + s], [0]);
const nearestIdx = (p: [number, number]) => ROUTE.findIndex((q) => q[0] === p[0] && q[1] === p[1]);

const MapScene: React.FC = () => {
  const f = useCurrentFrame(); const dur = S.map.dur;
  const draw = interpolate(f, [30, 200], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const zoom = interpolate(f, [0, dur], [1.07, 1.0], clamp);
  const km = Math.round(interpolate(f, [30, 200], [0, FACTS.distance.value], { ...clamp, easing: Easing.inOut(Easing.cubic) }) / 10) * 10;
  // the head of the route
  const d = draw * LEN; let i = 0; while (i < segs.length - 1 && d > cum[i + 1]) i++;
  const k = segs[i] ? Math.min(1, (d - cum[i]) / segs[i]) : 1;
  const head = [mx(ROUTE[i][0]) + (mx(ROUTE[i + 1][0]) - mx(ROUTE[i][0])) * k, my(ROUTE[i][1]) + (my(ROUTE[i + 1][1]) - my(ROUTE[i][1])) * k];
  const path = ROUTE.map((p, j) => `${j ? 'L' : 'M'}${mx(p[0]).toFixed(1)},${my(p[1]).toFixed(1)}`).join(' ');
  return (
    <Fade dur={dur} inF={18}>
      <AbsoluteFill style={{ background: '#05080b' }} />
      <AbsoluteFill style={{ transform: `translateY(${(1080 - H) / 2 - 30}px) scale(${zoom})`, transformOrigin: '50% 35%' }}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: W, height: H }}>
          <Img src={staticFile('mansa-musa/map.jpg')} style={{ width: W, height: H, filter: 'saturate(0.85) brightness(0.72) contrast(1.05)' }} />
          <svg width={W} height={H} style={{ position: 'absolute', left: 0, top: 0 }}>
            <path d={path} fill="none" stroke={ORANGE} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${LEN}`} strokeDashoffset={LEN * (1 - draw)} />
            {draw > 0 && draw < 1 && <circle cx={head[0]} cy={head[1]} r={9} fill={ORANGE} />}
            {PLACES.map((p) => {
              const at = cum[Math.max(0, nearestIdx(p.at))] / LEN; const o = interpolate(draw, [at - 0.02, at + 0.03], [0, 1], clamp);
              return (
                <g key={p.name} opacity={o}>
                  <circle cx={mx(p.at[0])} cy={my(p.at[1])} r={6} fill="#fff" stroke="#000" strokeWidth={2} />
                  <text x={mx(p.at[0]) + (p.side === 'l' ? -14 : 14)} y={my(p.at[1]) + 7} textAnchor={p.side === 'l' ? 'end' : 'start'} fontFamily={POP} fontWeight={800} fontSize={20} letterSpacing="0.12em" fill="#fff" style={{ paintOrder: 'stroke', stroke: 'rgba(0,0,0,0.75)', strokeWidth: 5 }}>{p.name}</text>
                </g>
              );
            })}
          </svg>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 900px 420px at 78% 92%, rgba(0,0,0,0.8), rgba(0,0,0,0))' }} />
      <div style={{ position: 'absolute', right: 120, bottom: 110, textAlign: 'right', opacity: interpolate(f, [26, 42], [0, 1], clamp) }}>
        <div style={{ fontFamily: POP, fontWeight: 900, fontSize: 150, color: '#fff', lineHeight: 1, letterSpacing: '-0.03em' }}>≈ {km.toLocaleString('en-GB')}</div>
        <div style={{ fontFamily: POP, fontWeight: 600, fontSize: 36, color: '#fff', marginTop: 8 }}>{FACTS.distance.text}</div>
        <div style={{ marginTop: 22, display: 'flex', gap: 20, alignItems: 'center', justifyContent: 'flex-end' }}><Stamp tag="illustrative" label="Route illustrative" delay={60} /><Src text={`${FACTS.distance.src} · ${FACTS.route.text}`} delay={70} /></div>
      </div>
    </Fade>
  );
};

const Claim: React.FC = () => (
  <Fade dur={S.claim.dur}>
    <Plate src="mansa-musa/gold.jpg" dur={S.claim.dur} from={1.06} to={1.14} dx={30} />
    <Scrim side="left" strength={0.85} />
    <div style={{ position: 'absolute', left: 140, top: 300 }}>
      <Stamp tag="talks" label="The chroniclers’ claim" delay={6} />
      <div style={{ height: 26 }} />
      {/* talks: thin, low-opacity type, never solid */}
      <Rise text="“80 camel-loads" size={104} weight={400} delay={12} stagger={1.2} color="rgba(255,255,255,0.72)" />
      <Rise text="of gold”" size={104} weight={400} delay={22} stagger={1.2} color="rgba(255,255,255,0.72)" />
      <div style={{ height: 30 }} />
      <Sequence from={60} layout="none"><div style={{ maxWidth: 820, fontFamily: POP, fontWeight: 600, fontSize: 34, lineHeight: 1.3, color: '#fff' }}><Rise text="Figures vary widely between writers." size={34} weight={600} stagger={0.4} spacing="0" /><Rise text="Historians read them as rhetoric, not counts." size={34} weight={600} delay={10} stagger={0.4} spacing="0" /></div></Sequence>
      <div style={{ height: 20 }} />
      <Src text={FACTS.claim.src} delay={90} />
    </div>
  </Fade>
);

const Mosque: React.FC = () => (
  <Fade dur={S.mosque.dur}>
    <Plate src="mansa-musa/mosque.jpg" dur={S.mosque.dur} from={1.04} to={1.12} dx={-24} />
    <Scrim side="left" strength={0.8} />
    <div style={{ position: 'absolute', left: 140, top: 330 }}>
      <Rise text="1327" size={150} delay={6} stagger={3} color={ORANGE} />
      <Rise text={FACTS.mosque.text} size={58} weight={800} delay={16} stagger={0.8} spacing="0" />
      <div style={{ height: 14 }} />
      <Rise text={FACTS.mosque.sub} size={36} weight={600} delay={34} stagger={0.6} spacing="0" />
      <div style={{ height: 26 }} />
      <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}><Stamp tag="verified" label="UNESCO World Heritage" delay={50} /><Src text={FACTS.mosque.src} delay={58} /></div>
    </div>
  </Fade>
);

const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [8, 38], [0, 1], { ...clamp, easing: ease });
  return (
    <AbsoluteFill style={{ background: '#fff', alignItems: 'center', justifyContent: 'center', opacity: interpolate(f, [0, 8], [0, 1], clamp) }}>
      <Img src={staticFile('mansa-musa/logo.png')} style={{ width: 420, opacity: p, transform: `scale(${0.94 + 0.06 * p})`, clipPath: `inset(0 ${100 - p * 100}% 0 0)` }} />
    </AbsoluteFill>
  );
};

export const MansaMusaOpening: React.FC = () => (
  <AbsoluteFill style={{ background: '#000' }}>
    <Sequence from={S.open.from} durationInFrames={S.open.dur}><Opening /></Sequence>
    <Sequence from={S.map.from} durationInFrames={S.map.dur}><MapScene /></Sequence>
    <Sequence from={S.claim.from} durationInFrames={S.claim.dur}><Claim /></Sequence>
    <Sequence from={S.mosque.from} durationInFrames={S.mosque.dur}><Mosque /></Sequence>
    <Sequence from={0} durationInFrames={S.end.from}><Grain /></Sequence>
    <Sequence from={S.end.from} durationInFrames={S.end.dur}><EndCard /></Sequence>
  </AbsoluteFill>
);
