import { useId } from "react";
import styles from "./Ocean.module.css";

/**
 * Glossy tropical fish, drawn as SVG so they stay crisp and light.
 * All species face right; the swimming lane flips them when needed.
 */
export type FishKind = "clown" | "yellowTang" | "blueTang" | "butterfly" | "tetra";

export function Fish({ kind, className }: { kind: FishKind; className?: string }) {
  const raw = useId().replace(/[^a-zA-Z0-9]/g, "");
  const u = (k: string) => `${raw}-${k}`;
  const url = (k: string) => `url(#${u(k)})`;

  const eye = (cx: number, cy: number, r = 3.4) => (
    <g>
      <circle cx={cx} cy={cy} r={r + 1.2} fill="#fff" opacity="0.85" />
      <circle cx={cx} cy={cy} r={r} fill="#0c0c14" />
      <circle cx={cx + r * 0.35} cy={cy - r * 0.35} r={r * 0.38} fill="#fff" />
    </g>
  );

  const gloss = (d: string) => <path d={d} fill={url("gloss")} opacity="0.55" />;

  let body: React.ReactNode;
  let defs: React.ReactNode;

  switch (kind) {
    case "clown": {
      const shape = "M20 35C30 14 70 10 96 24c10 6 12 16 0 22C70 60 30 56 20 35Z";
      defs = (
        <>
          <linearGradient id={u("body")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffb347" />
            <stop offset="0.5" stopColor="#ff7a00" />
            <stop offset="1" stopColor="#d94f00" />
          </linearGradient>
          <clipPath id={u("clip")}>
            <path d={shape} />
          </clipPath>
        </>
      );
      body = (
        <>
          <g className={styles.tail}>
            <path d="M24 35 6 18c-3 9-3 25 0 34Z" fill={url("body")} stroke="#1a1a1a" strokeWidth="2" strokeLinejoin="round" />
          </g>
          <path d="M40 19c8-12 26-14 40-4" fill="#ff8a10" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" />
          <path d="M48 52c6 8 18 9 26 4" fill="#ff8a10" stroke="#1a1a1a" strokeWidth="2" />
          <path d={shape} fill={url("body")} />
          <g clipPath={url("clip")} stroke="#1a1a1a" strokeWidth="2" fill="#fff">
            <path d="M40 8c6 14 6 34 0 52h10c6-18 6-38 0-52Z" />
            <path d="M66 8c5 14 5 34 0 52h9c5-18 5-38 0-52Z" />
            <path d="M86 10c4 12 4 28 0 44h7c4-16 4-32 0-44Z" />
          </g>
          <path d={shape} fill="none" stroke="#1a1a1a" strokeWidth="1.6" />
          <ellipse cx="76" cy="42" rx="6" ry="3.4" fill="#ff9c2a" stroke="#1a1a1a" strokeWidth="1.4" transform="rotate(25 76 42)" />
          {gloss("M34 24c14-9 40-11 58-1-18-3-40-1-58 5Z")}
          {eye(97, 31)}
        </>
      );
      break;
    }
    case "yellowTang": {
      const shape = "M22 36C30 10 68 4 92 22c10 8 12 20 0 28C68 66 30 62 22 36Z";
      defs = (
        <linearGradient id={u("body")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff785" />
          <stop offset="0.5" stopColor="#ffd600" />
          <stop offset="1" stopColor="#efa800" />
        </linearGradient>
      );
      body = (
        <>
          <g className={styles.tail}>
            <path d="M26 36 8 21c2 10 2 20 0 30Z" fill={url("body")} />
          </g>
          <path d="M30 24C38 2 76 -2 92 20" fill="#ffd200" opacity="0.95" />
          <path d="M30 48c8 20 44 24 62 4" fill="#ffd200" opacity="0.95" />
          <path d={shape} fill={url("body")} />
          <path d="M94 30l14 4-14 6Z" fill="#ffd600" />
          <ellipse cx="28" cy="36" rx="2.6" ry="1.6" fill="#fff" />
          <path d="M70 38c4 2 8 2 12 0" stroke="#e39a00" strokeWidth="1.4" fill="none" />
          {gloss("M36 22c16-12 40-14 54-2-16-4-36-2-54 6Z")}
          {eye(90, 30, 3)}
        </>
      );
      break;
    }
    case "blueTang": {
      const shape = "M18 36C28 16 70 10 98 26c10 6 10 16 0 22C70 60 28 56 18 36Z";
      defs = (
        <linearGradient id={u("body")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6aa8ff" />
          <stop offset="0.5" stopColor="#1f5ae0" />
          <stop offset="1" stopColor="#123199" />
        </linearGradient>
      );
      body = (
        <>
          <g className={styles.tail}>
            <path d="M22 36 4 22c4 9 4 19 0 28Z" fill="#ffd21f" stroke="#1a2540" strokeWidth="1.4" />
          </g>
          <path d="M30 24c14-12 46-16 64 0" fill="#1f5ae0" stroke="#0b1430" strokeWidth="2" />
          <path d={shape} fill={url("body")} />
          <path d="M92 30c-16-8-40-6-58 6 16-4 30-2 40 6 6-6 12-10 18-12Z" fill="#0b1430" />
          <path d="M26 40c8 4 14 4 20 0" stroke="#0b1430" strokeWidth="3" fill="none" strokeLinecap="round" />
          {gloss("M34 26c16-10 42-12 60 0-18-4-40-2-60 4Z")}
          {eye(95, 32, 3.2)}
        </>
      );
      break;
    }
    case "butterfly": {
      const shape = "M22 38C26 14 64 4 88 24c10 8 10 20 0 28C64 70 26 62 22 38Z";
      defs = (
        <>
          <linearGradient id={u("body")} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ffd800" />
            <stop offset="0.35" stopColor="#fff3a8" />
            <stop offset="0.6" stopColor="#ffffff" />
            <stop offset="1" stopColor="#f3f6ff" />
          </linearGradient>
          <clipPath id={u("clip")}>
            <path d={shape} />
          </clipPath>
        </>
      );
      body = (
        <>
          <g className={styles.tail}>
            <path d="M26 38 10 26c2 8 2 16 0 24Z" fill="#ffd800" />
          </g>
          <path d="M58 14C52 4 36 -2 20 2" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d={shape} fill={url("body")} />
          <g clipPath={url("clip")} fill="#141414">
            <path d="M52 0l14 0-12 80H40Z" />
            <path d="M74 4h8l-8 80h-8Z" opacity="0.9" />
          </g>
          <path d="M92 34l10 4-10 4Z" fill="#141414" />
          {gloss("M34 26c14-12 36-14 50-4-14-2-32 0-50 8Z")}
          {eye(86, 33, 2.8)}
        </>
      );
      break;
    }
    case "tetra":
    default: {
      defs = (
        <linearGradient id={u("body")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9f6ff" />
          <stop offset="0.5" stopColor="#2fb7ff" />
          <stop offset="1" stopColor="#ff4f7a" />
        </linearGradient>
      );
      body = (
        <>
          <g className={styles.tail}>
            <path d="M26 35 10 26c2 6 2 12 0 18Z" fill="#8fdcff" opacity="0.9" />
          </g>
          <path d="M24 35c10-12 50-14 74-4 6 3 6 6 0 8-24 10-64 8-74-4Z" fill={url("body")} />
          <path d="M34 33c18-4 40-4 58-1" stroke="#00e5ff" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          {eye(90, 33, 2.4)}
        </>
      );
    }
  }

  return (
    <svg viewBox="0 0 120 70" className={className} aria-hidden="true" focusable="false" overflow="visible">
      <defs>
        <linearGradient id={u("gloss")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        {defs}
      </defs>
      {body}
    </svg>
  );
}
