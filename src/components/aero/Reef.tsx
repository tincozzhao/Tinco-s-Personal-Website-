import { asset } from "@/lib/asset";
import styles from "./Ocean.module.css";

/**
 * The coral reef at the bottom of the page, drawn as one wide SVG.
 * Everything is generated from a seeded random so server and client match.
 */

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

type Seg = { d: string; w: number };

/** Branching coral (staghorn or sea fan) as a list of stroked segments. */
function branches(
  x: number,
  y: number,
  angle: number,
  length: number,
  width: number,
  depth: number,
  spread: number,
  rand: () => number,
  out: Seg[],
) {
  const bend = (rand() - 0.5) * 0.5;
  const x2 = x + Math.cos(angle) * length;
  const y2 = y + Math.sin(angle) * length;
  const cx = x + Math.cos(angle + bend) * length * 0.55;
  const cy = y + Math.sin(angle + bend) * length * 0.55;
  out.push({ d: `M${x.toFixed(1)} ${y.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`, w: width });
  if (depth <= 0) return;
  const kids = rand() > 0.35 ? 2 : 3;
  for (let i = 0; i < kids; i += 1) {
    const offset = (i / (kids - 1) - 0.5) * spread + (rand() - 0.5) * 0.25;
    branches(x2, y2, angle + offset, length * (0.68 + rand() * 0.18), width * 0.72, depth - 1, spread * 0.92, rand, out);
  }
}

function Staghorn({ x, y, scale, seed, gradient }: { x: number; y: number; scale: number; seed: number; gradient: string }) {
  const rand = seeded(seed);
  const segs: Seg[] = [];
  for (let i = 0; i < 4; i += 1) {
    branches(0, 0, -Math.PI / 2 + (i - 1.5) * 0.42, 44, 13, 3, 0.9, rand, segs);
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} strokeLinecap="round" fill="none">
      {segs.map((seg, i) => (
        <path key={i} d={seg.d} stroke={`url(#${gradient})`} strokeWidth={seg.w} />
      ))}
      {segs.map((seg, i) =>
        seg.w < 6 ? null : <path key={`h${i}`} d={seg.d} stroke="#fff" strokeOpacity="0.28" strokeWidth={seg.w * 0.22} transform={`translate(${-seg.w * 0.18} 0)`} />,
      )}
    </g>
  );
}

function SeaFan({ x, y, scale, seed }: { x: number; y: number; scale: number; seed: number }) {
  const rand = seeded(seed);
  const segs: Seg[] = [];
  for (let i = 0; i < 5; i += 1) {
    branches(0, 0, -Math.PI / 2 + (i - 2) * 0.3, 40, 5, 4, 0.7, rand, segs);
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} strokeLinecap="round" fill="none">
      <g className={styles.fan}>
        <path d="M0 0C-120-40-130-180-40-230 30-260 120-220 130-130 136-60 70-10 0 0Z" fill="url(#reef-fan-web)" />
        {segs.map((seg, i) => (
          <path key={i} d={seg.d} stroke="url(#reef-fan)" strokeWidth={seg.w} />
        ))}
      </g>
    </g>
  );
}

function BrainCoral({ x, y, rx, ry, seed }: { x: number; y: number; rx: number; ry: number; seed: number }) {
  const rand = seeded(seed);
  const clip = `brain-${seed}`;
  const lines = [];
  for (let row = -ry; row < 4; row += 9) {
    let d = `M${-rx} ${row}`;
    for (let px = -rx; px < rx; px += 14) {
      d += `q7 ${(rand() - 0.5) * 12} 14 0`;
    }
    lines.push(d);
  }
  return (
    <g transform={`translate(${x} ${y})`}>
      <clipPath id={clip}>
        <path d={`M${-rx} 0A${rx} ${ry} 0 0 1 ${rx} 0Z`} />
      </clipPath>
      <path d={`M${-rx} 0A${rx} ${ry} 0 0 1 ${rx} 0Z`} fill="url(#reef-brain)" />
      <g clipPath={`url(#${clip})`} fill="none" stroke="#b5571f" strokeOpacity="0.55" strokeWidth="2.4" strokeLinecap="round">
        {lines.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      <ellipse cx={-rx * 0.3} cy={-ry * 0.62} rx={rx * 0.42} ry={ry * 0.16} fill="#fff" opacity="0.32" />
    </g>
  );
}

function Tubes({ x, y, scale }: { x: number; y: number; scale: number }) {
  const tubes = [
    { dx: -26, h: 92, w: 26 },
    { dx: 4, h: 130, w: 30 },
    { dx: 34, h: 74, w: 24 },
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {tubes.map((tube, i) => (
        <g key={i}>
          <path
            d={`M${tube.dx - tube.w / 2} 0C${tube.dx - tube.w / 2 - 4} ${-tube.h * 0.5} ${tube.dx - tube.w / 2 - 2} ${-tube.h} ${tube.dx - tube.w / 2 - 3} ${-tube.h}H${tube.dx + tube.w / 2 + 3}C${tube.dx + tube.w / 2 + 2} ${-tube.h} ${tube.dx + tube.w / 2 + 4} ${-tube.h * 0.5} ${tube.dx + tube.w / 2} 0Z`}
            fill="url(#reef-tube)"
          />
          <ellipse cx={tube.dx} cy={-tube.h} rx={tube.w / 2 + 3} ry={5} fill="#ffe38a" />
          <ellipse cx={tube.dx} cy={-tube.h + 1} rx={tube.w / 2 - 2} ry={3.2} fill="#7a3d00" opacity="0.85" />
          <path d={`M${tube.dx - tube.w / 2 + 4} ${-tube.h + 10}V-8`} stroke="#fff" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
}

function Anemone({ x, y, scale, seed, color }: { x: number; y: number; scale: number; seed: number; color: string }) {
  const rand = seeded(seed);
  const tentacles = Array.from({ length: 26 }, (_, i) => {
    const a = -Math.PI + (i / 25) * Math.PI;
    const len = 46 + rand() * 26;
    const ex = Math.cos(a) * len * 0.9;
    const ey = Math.sin(a) * len - 12;
    return `M${(Math.cos(a) * 18).toFixed(1)} -8Q${(ex * 0.4).toFixed(1)} ${(ey * 0.9).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
  });
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className={styles.anemone} style={{ animationDelay: `${-seed % 7}s` }}>
        {tentacles.map((d, i) => (
          <path key={i} d={d} stroke={`url(#${color})`} strokeWidth="7" strokeLinecap="round" fill="none" />
        ))}
      </g>
      <ellipse cx="0" cy="-4" rx="24" ry="10" fill="#c23a7a" />
      <ellipse cx="-6" cy="-8" rx="10" ry="3" fill="#fff" opacity="0.35" />
    </g>
  );
}

function Seaweed({ x, y, height, seed, tone }: { x: number; y: number; height: number; seed: number; tone: string }) {
  const rand = seeded(seed);
  const blades = Array.from({ length: 4 }, (_, i) => {
    const h = height * (0.6 + rand() * 0.4);
    const sway = 18 + rand() * 14;
    const dx = (i - 1.5) * 9;
    return `M${dx} 0C${dx + sway} ${-h * 0.3} ${dx - sway} ${-h * 0.6} ${dx + sway * 0.4} ${-h}`;
  });
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={styles.weed} style={{ animationDelay: `${-(seed % 9)}s` }}>
        {blades.map((d, i) => (
          <path key={i} d={d} stroke={tone} strokeWidth={9 - i} strokeLinecap="round" fill="none" opacity={0.9 - i * 0.08} />
        ))}
      </g>
    </g>
  );
}

function Scallop({ x, y, scale, rotate = 0 }: { x: number; y: number; scale: number; rotate?: number }) {
  const ribs = Array.from({ length: 9 }, (_, i) => {
    const a = Math.PI + 0.25 + (i / 8) * (Math.PI - 0.5);
    return `M0 0L${(Math.cos(a) * 26).toFixed(1)} ${(Math.sin(a) * 26).toFixed(1)}`;
  });
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d="M0 0L-24-12C-22-26-10-32 0-32S22-26 24-12Z" fill="url(#reef-shell)" />
      <g stroke="#d9826b" strokeWidth="1.6" strokeOpacity="0.8">
        {ribs.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      <path d="M-7 0h14l-3 5h-8Z" fill="#f2b9a0" />
    </g>
  );
}

function Starfish({ x, y, scale, rotate = 0 }: { x: number; y: number; scale: number; rotate?: number }) {
  let d = "";
  for (let i = 0; i < 10; i += 1) {
    const r = i % 2 === 0 ? 30 : 11;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    d += `${i === 0 ? "M" : "L"}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
  }
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale} ${scale * 0.55})`}>
      <path d={`${d}Z`} fill="url(#reef-star)" stroke="#d2541e" strokeWidth="4" strokeLinejoin="round" />
      <circle cx="0" cy="-12" r="2" fill="#ffe1b0" />
      <circle cx="10" cy="-2" r="2" fill="#ffe1b0" />
      <circle cx="-9" cy="-3" r="2" fill="#ffe1b0" />
    </g>
  );
}

function Conch({ x, y, scale, rotate = 0 }: { x: number; y: number; scale: number; rotate?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d="M-30 0C-34-14-18-26 2-24 18-22 30-14 34-4 22-6 12 0 4 4-10 8-26 8-30 0Z" fill="url(#reef-conch)" />
      <path d="M-18-6c8-6 20-8 30-4M-10-14c8-2 16-2 22 2" stroke="#c4846a" strokeWidth="1.6" fill="none" />
      <path d="M8 2c6-2 14-2 20-4" stroke="#ffd7e4" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

export function Reef() {
  return (
    <svg className={styles.reefSvg} viewBox="0 0 1600 620" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="reef-pink" x1="0" y1="1" x2="0" y2="0" gradientUnits="objectBoundingBox">
          <stop offset="0" stopColor="#d9467f" />
          <stop offset="1" stopColor="#ffb3d1" />
        </linearGradient>
        <linearGradient id="reef-orange" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ee5a24" />
          <stop offset="1" stopColor="#ffc06b" />
        </linearGradient>
        <linearGradient id="reef-fan" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#7d36c9" />
          <stop offset="1" stopColor="#d6a2ff" />
        </linearGradient>
        <radialGradient id="reef-fan-web" cx="0.5" cy="0.7" r="0.6">
          <stop offset="0" stopColor="#b678ff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#b678ff" stopOpacity="0.05" />
        </radialGradient>
        <radialGradient id="reef-brain" cx="0.4" cy="0.2" r="0.9">
          <stop offset="0" stopColor="#ffd27a" />
          <stop offset="0.6" stopColor="#f59a3c" />
          <stop offset="1" stopColor="#c8611f" />
        </radialGradient>
        <linearGradient id="reef-tube" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffd84a" />
          <stop offset="0.6" stopColor="#ffc21a" />
          <stop offset="1" stopColor="#e29300" />
        </linearGradient>
        <linearGradient id="reef-anemone" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ff5fa8" />
          <stop offset="1" stopColor="#ffe0f0" />
        </linearGradient>
        <linearGradient id="reef-anemone-violet" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#a55cff" />
          <stop offset="1" stopColor="#f2e2ff" />
        </linearGradient>
        <linearGradient id="reef-shell" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff3ea" />
          <stop offset="1" stopColor="#ffb9a1" />
        </linearGradient>
        <linearGradient id="reef-conch" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff1e4" />
          <stop offset="1" stopColor="#f2a98d" />
        </linearGradient>
        <radialGradient id="reef-star" cx="0.4" cy="0.35" r="0.8">
          <stop offset="0" stopColor="#ffb36b" />
          <stop offset="1" stopColor="#f0642a" />
        </radialGradient>
        <linearGradient id="reef-rock" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9fb4cf" />
          <stop offset="0.5" stopColor="#7a8fb0" />
          <stop offset="1" stopColor="#4a5d80" />
        </linearGradient>
        <linearGradient id="reef-sand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff1c4" />
          <stop offset="0.4" stopColor="#f2d793" />
          <stop offset="1" stopColor="#d9b36a" />
        </linearGradient>
        <pattern id="reef-sand-grain" width="256" height="256" patternUnits="userSpaceOnUse">
          <image href={asset("/images/world/sand.webp")} width="256" height="256" />
        </pattern>
        <linearGradient id="reef-light" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bff7ff" stopOpacity="0" />
          <stop offset="0.35" stopColor="#bff7ff" stopOpacity="0.3" />
          <stop offset="1" stopColor="#bff7ff" stopOpacity="0" />
        </linearGradient>
        <filter id="reef-far-blur" x="-5%" y="-10%" width="110%" height="120%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <filter id="reef-mid-blur" x="-5%" y="-10%" width="110%" height="120%">
          <feGaussianBlur stdDeviation="0.8" />
        </filter>
        <linearGradient id="reef-far-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3aa8cf" stopOpacity="0" />
          <stop offset="0.25" stopColor="#3aa8cf" stopOpacity="0.9" />
          <stop offset="1" stopColor="#2b8fb8" />
        </linearGradient>
        <linearGradient id="reef-haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2fb3d6" stopOpacity="0" />
          <stop offset="0.3" stopColor="#2fb3d6" stopOpacity="0.28" />
          <stop offset="0.65" stopColor="#2fb3d6" stopOpacity="0.08" />
          <stop offset="1" stopColor="#2fb3d6" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="reef-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.6" stopColor="#003a5c" stopOpacity="0" />
          <stop offset="1" stopColor="#003a5c" stopOpacity="0.22" />
        </linearGradient>
        <linearGradient id="reef-fade-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="1" />
        </linearGradient>
        <mask id="reef-caustics-fade" maskUnits="userSpaceOnUse" x="-60" y="300" width="1720" height="320">
          <rect x="-60" y="300" width="1720" height="320" fill="url(#reef-fade-grad)" />
        </mask>
        <pattern id="reef-caustics" width="360" height="360" patternUnits="userSpaceOnUse">
          <image href={asset("/images/world/caustics.webp")} width="360" height="360" />
        </pattern>
      </defs>

      {/* far reef: soft, blue-tinted silhouettes for depth */}
      <g filter="url(#reef-far-blur)" opacity="0.45">
        <path d="M0 500C80 470 140 480 200 456s120-10 170 12 120 6 180-18 140-6 200 18 120 0 190-24 150 6 220 24 140-12 220-18 140 12 220 24V620H0Z" fill="url(#reef-far-fill)" />
        <Staghorn x={260} y={470} scale={1.1} seed={41} gradient="reef-fan" />
        <Staghorn x={1180} y={470} scale={1.2} seed={77} gradient="reef-pink" />
        <SeaFan x={820} y={466} scale={0.8} seed={19} />
        <Tubes x={480} y={480} scale={0.8} />
        <Staghorn x={1460} y={476} scale={0.9} seed={91} gradient="reef-orange" />
        <SeaFan x={60} y={480} scale={0.7} seed={23} />
      </g>

      {/* mid-depth: smaller corals between the far and near rows */}
      <g opacity="0.85" filter="url(#reef-mid-blur)">
        <Staghorn x={330} y={500} scale={0.7} seed={101} gradient="reef-fan" />
        <Anemone x={640} y={500} scale={0.6} seed={103} color="reef-anemone" />
        <SeaFan x={1000} y={496} scale={0.6} seed={107} />
        <Staghorn x={1330} y={500} scale={0.75} seed={109} gradient="reef-pink" />
        <Seaweed x={1130} y={500} height={130} seed={113} tone="#2c9f78" />
        <Seaweed x={210} y={500} height={120} seed={117} tone="#2c9f78" />
      </g>

      <g>
      {/* sand floor */}
      <path d="M0 520C160 500 300 512 460 506s320-24 500-14 280 22 420 12 160-14 220-10V620H0Z" fill="url(#reef-sand)" />
      <path d="M0 520C160 500 300 512 460 506s320-24 500-14 280 22 420 12 160-14 220-10V620H0Z" fill="url(#reef-sand-grain)" opacity="0.55" />
      <path className={styles.sandRipples} d="M60 560c40-6 80-6 120 0M300 580c50-8 100-8 150 0M620 556c40-5 80-5 120 0M980 576c60-8 120-8 180 0M1320 560c40-6 80-6 120 0" />

      {/* soft contact shadows on the sand */}
      <g fill="#7a5a2a" opacity="0.18">
        <ellipse cx="300" cy="534" rx="260" ry="16" />
        <ellipse cx="880" cy="522" rx="300" ry="16" />
        <ellipse cx="1400" cy="530" rx="240" ry="16" />
      </g>

      {/* rocks */}
      <path d="M90 528C96 480 150 456 200 470s70 40 64 62Z" fill="url(#reef-rock)" />
      <path d="M560 520c-6-40 40-70 96-62s84 40 70 66Z" fill="url(#reef-rock)" />
      <path d="M1040 516c0-36 48-58 98-48s66 34 52 54Z" fill="url(#reef-rock)" />
      <path d="M1380 522c4-30 44-50 84-40s56 30 44 46Z" fill="url(#reef-rock)" />

      {/* left cluster */}
      <Seaweed x={40} y={530} height={210} seed={3} tone="#3fbf6a" />
      <SeaFan x={150} y={492} scale={0.95} seed={8} />
      <Staghorn x={250} y={520} scale={1.15} seed={13} gradient="reef-pink" />
      <BrainCoral x={380} y={528} rx={74} ry={56} seed={5} />
      <Anemone x={470} y={528} scale={0.85} seed={21} color="reef-anemone" />
      <Tubes x={540} y={522} scale={0.9} />
      <Seaweed x={600} y={526} height={150} seed={11} tone="#6ad46a" />

      {/* middle cluster (keeps the center lively on narrow screens) */}
      <Staghorn x={700} y={512} scale={1.25} seed={29} gradient="reef-orange" />
      <Anemone x={790} y={514} scale={1.05} seed={33} color="reef-anemone-violet" />
      <BrainCoral x={890} y={514} rx={64} ry={48} seed={9} />
      <Tubes x={980} y={512} scale={1.1} />
      <Staghorn x={1070} y={514} scale={1} seed={47} gradient="reef-pink" />
      <Seaweed x={760} y={520} height={180} seed={15} tone="#2fae74" />

      {/* right cluster */}
      <SeaFan x={1210} y={508} scale={1.15} seed={55} />
      <Anemone x={1300} y={520} scale={0.9} seed={61} color="reef-anemone" />
      <BrainCoral x={1420} y={524} rx={70} ry={52} seed={17} />
      <Staghorn x={1530} y={524} scale={1.05} seed={67} gradient="reef-orange" />
      <Seaweed x={1580} y={530} height={220} seed={7} tone="#3fbf6a" />

      {/* shells on the sand */}
      <Scallop x={330} y={590} scale={0.9} rotate={-8} />
      <Starfish x={640} y={590} scale={0.9} rotate={12} />
      <Conch x={860} y={596} scale={0.85} rotate={-6} />
      <Scallop x={1120} y={600} scale={0.75} rotate={10} />
      <Starfish x={1340} y={596} scale={0.75} rotate={-20} />

      </g>

      {/* water haze on the tops, a little shade at the bottom, light dancing over it all */}
      <rect x="0" y="260" width="1600" height="360" fill="url(#reef-haze)" />
      <rect x="0" y="0" width="1600" height="620" fill="url(#reef-shade)" />
      <rect className={styles.reefCaustics} x="-60" y="300" width="1720" height="320" fill="url(#reef-caustics)" mask="url(#reef-caustics-fade)" />
      <rect x="0" y="380" width="1600" height="240" fill="url(#reef-light)" />
    </svg>
  );
}
