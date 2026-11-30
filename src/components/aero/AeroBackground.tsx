"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { asset } from "@/lib/asset";
import styles from "./AeroBackground.module.css";

gsap.registerPlugin(ScrollTrigger);

/* ---------- clouds ---------- */

type Puff = [cx: number, cy: number, r: number];

const cloudShapes: Puff[][] = [
  [
    [60, 70, 38], [105, 48, 46], [160, 40, 54], [215, 58, 42], [250, 80, 28],
    [32, 90, 24], [90, 92, 30], [140, 88, 40], [200, 92, 30],
  ],
  [
    [50, 60, 30], [90, 38, 40], [140, 46, 34], [180, 66, 22], [110, 72, 28], [30, 74, 18], [70, 78, 24], [150, 76, 22],
  ],
  [
    [70, 80, 44], [130, 52, 60], [200, 36, 68], [270, 54, 54], [330, 76, 40],
    [34, 98, 24], [366, 98, 22], [110, 100, 34], [180, 96, 44], [260, 98, 38], [320, 100, 28],
  ],
];

function Cloud({ shape, id }: { shape: number; id: string }) {
  const puffs = cloudShapes[shape];
  const width = shape === 2 ? 400 : shape === 0 ? 280 : 210;
  return (
    <svg viewBox={`0 0 ${width} 130`} className={styles.cloudSvg} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-puff`} cx="0.42" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.7" stopColor="#f4fbff" />
          <stop offset="1" stopColor="#c9e4f6" />
        </radialGradient>
        <filter id={`${id}-soft`} x="-10%" y="-20%" width="120%" height="140%">
          <feGaussianBlur stdDeviation="1.6" />
        </filter>
      </defs>
      <g filter={`url(#${id}-soft)`}>
        {puffs.map(([cx, cy, r], index) => (
          <circle key={index} cx={cx} cy={cy} r={r} fill={`url(#${id}-puff)`} />
        ))}
      </g>
    </svg>
  );
}

const cloudPlacements = [
  { shape: 2, left: 4, top: 14, size: 34, layer: "far" },
  { shape: 1, left: 42, top: 8, size: 16, layer: "far" },
  { shape: 0, left: 66, top: 22, size: 26, layer: "near" },
  { shape: 1, left: 22, top: 34, size: 20, layer: "near" },
  { shape: 2, left: 84, top: 40, size: 30, layer: "far" },
  { shape: 0, left: 108, top: 12, size: 24, layer: "near" },
  { shape: 2, left: 140, top: 30, size: 32, layer: "far" },
  { shape: 1, left: 170, top: 16, size: 18, layer: "near" },
] as const;

/* ---------- bubbles ---------- */

const bubbles = Array.from({ length: 18 }, (_, index) => {
  // deterministic pseudo-random values so server and client markup match
  const seed = Math.sin(index * 91.7 + 13.1) * 10000;
  const rand = seed - Math.floor(seed);
  const seed2 = Math.sin(index * 47.3 + 7.9) * 10000;
  const rand2 = seed2 - Math.floor(seed2);
  return {
    left: Math.round(rand * 96 + 2),
    size: Math.round(14 + rand2 * 58),
    duration: Math.round(16 + rand * 22),
    delay: -Math.round(rand2 * 30),
    sway: Math.round(18 + rand * 40),
  };
});

export function AeroBackground() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const world = root.querySelector<HTMLElement>("[data-world]");
      const sky = root.querySelector<HTMLElement>("[data-sky-drift]");
      if (!world || !sky) return;

      // Descend from the meadow into the lake as the visitor scrolls.
      gsap.to(world, {
        yPercent: -50,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
        },
      });
      // Clouds and sun lag behind for depth.
      gsap.to(sky, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
        },
      });

      // Gentle pointer parallax on the layered scenery.
      const layers = gsap.utils.toArray<HTMLElement>("[data-depth]", root);
      const movers = layers.map((layer) => ({
        x: gsap.quickTo(layer, "x", { duration: 1.4, ease: "power3.out" }),
        y: gsap.quickTo(layer, "y", { duration: 1.4, ease: "power3.out" }),
        depth: Number(layer.dataset.depth),
      }));
      const onMove = (event: PointerEvent) => {
        const dx = event.clientX / window.innerWidth - 0.5;
        const dy = event.clientY / window.innerHeight - 0.5;
        movers.forEach((mover) => {
          mover.x(-dx * mover.depth);
          mover.y(-dy * mover.depth * 0.5);
        });
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      return () => window.removeEventListener("pointermove", onMove);
    });

    return () => media.revert();
  }, []);

  return (
    <div className={styles.scene} ref={rootRef} aria-hidden="true">
      <div className={styles.world} data-world>
        {/* ---- the sky ---- */}
        <div className={styles.sky} />
        <div className={styles.skyDrift} data-sky-drift>
          <div className={styles.sun} data-depth="10">
            <span className={styles.sunRays} />
            <span className={styles.sunCore} />
            <span className={`${styles.flare} ${styles.flareA}`} />
            <span className={`${styles.flare} ${styles.flareB}`} />
            <span className={`${styles.flare} ${styles.flareC}`} />
          </div>
          <svg className={styles.aurora} viewBox="0 0 1600 600" preserveAspectRatio="none">
            <defs>
              <linearGradient id="aurora-a" x1="0" x2="1">
                <stop offset="0" stopColor="#fff" stopOpacity="0" />
                <stop offset="0.5" stopColor="#fff" stopOpacity="0.85" />
                <stop offset="1" stopColor="#bff6ff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M-40 420C300 260 620 200 900 230s520 60 760-120" />
            <path d="M-40 460C320 300 640 250 920 270s500 40 740-140" />
            <path d="M-40 500C340 360 700 320 960 320s460 10 700-160" />
          </svg>
          <span className={`${styles.orb} ${styles.orbA}`} />
          <span className={`${styles.orb} ${styles.orbB}`} />
          <div className={styles.cloudTrack}>
            {[0, 1].map((copy) =>
              cloudPlacements.map((cloud, index) => (
                <div
                  key={`${copy}-${index}`}
                  className={`${styles.cloud} ${cloud.layer === "near" ? styles.cloudNear : styles.cloudFar}`}
                  style={{
                    left: `${(cloud.left + copy * 200) / 4}%`,
                    top: `${cloud.top}%`,
                    width: `${cloud.size / 4}%`,
                  }}
                >
                  <Cloud shape={cloud.shape} id={`cloud-${copy}-${index}`} />
                </div>
              )),
            )}
          </div>
        </div>

        {/* ---- the meadow ---- */}
        <svg
          className={styles.hills}
          viewBox="0 0 1600 520"
          preserveAspectRatio="xMidYMax slice"
          data-depth="18"
        >
          <defs>
            <linearGradient id="hill-far" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#a9e38a" />
              <stop offset="1" stopColor="#5fb66a" />
            </linearGradient>
            <linearGradient id="hill-mid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#b8f25a" />
              <stop offset="0.6" stopColor="#62bf26" />
              <stop offset="1" stopColor="#3f9a17" />
            </linearGradient>
            <linearGradient id="hill-near" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#d2ff6e" />
              <stop offset="0.35" stopColor="#7fd636" />
              <stop offset="1" stopColor="#2f8a10" />
            </linearGradient>
            <radialGradient id="tree-canopy" cx="0.4" cy="0.3" r="0.7">
              <stop offset="0" stopColor="#b6f45c" />
              <stop offset="0.6" stopColor="#4fae22" />
              <stop offset="1" stopColor="#2a7a0e" />
            </radialGradient>
            <linearGradient id="ridge-shine" x1="0" x2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#fff" stopOpacity="0.7" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 300C180 230 360 220 520 260s300 30 470-20 380-60 610 10V520H0Z" fill="url(#hill-far)" opacity="0.9" />
          <path d="M0 360C220 290 420 300 640 330s420 0 620-50 260 0 340 30V520H0Z" fill="url(#hill-mid)" />
          <path className={styles.ridge} d="M0 360C220 290 420 300 640 330s420 0 620-50 260 0 340 30" stroke="url(#ridge-shine)" />
          <g className={styles.tree} transform="translate(1470 262) scale(0.85)">
            <path d="M-6 70c2-24 2-44 0-62h12c-2 18-2 38 0 62Z" fill="#6b4a2a" />
            <circle cx="0" cy="0" r="38" fill="url(#tree-canopy)" />
            <circle cx="-34" cy="16" r="26" fill="url(#tree-canopy)" />
            <circle cx="32" cy="14" r="28" fill="url(#tree-canopy)" />
            <circle cx="-10" cy="-24" r="22" fill="url(#tree-canopy)" />
            <ellipse cx="-12" cy="-22" rx="20" ry="9" fill="#fff" opacity="0.28" />
          </g>
          <path d="M0 420C260 370 520 380 800 410s560 10 800-40V520H0Z" fill="url(#hill-near)" />
          <path className={styles.ridge} d="M0 420C260 370 520 380 800 410s560 10 800-40" stroke="url(#ridge-shine)" />
        </svg>

        {/* ---- the lake ---- */}
        <div className={styles.lake}>
          <svg className={styles.waterline} viewBox="0 0 1600 40" preserveAspectRatio="none">
            <path d="M0 18C100 6 200 30 300 18s200-12 300 0 200 12 300 0 200-12 300 0 200 12 300 0 100-6 100-6V40H0Z" />
          </svg>
          <span className={styles.shimmer} />
          <span className={`${styles.ripple} ${styles.rippleA}`} />
          <span className={`${styles.ripple} ${styles.rippleB}`} />
          <span className={`${styles.ripple} ${styles.rippleC}`} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={`${styles.lotus} ${styles.lotusA}`} src={asset("/images/decor/lily-pads.webp")} alt="" width={372} height={420} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={`${styles.lotus} ${styles.lotusB}`} src={asset("/images/decor/lotus-blush.webp")} alt="" width={420} height={291} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={`${styles.lotus} ${styles.lotusC}`} src={asset("/images/decor/lotus-white.webp")} alt="" width={420} height={382} />
          <div className={styles.deep}>
            <span className={styles.godRays} />
            <span className={styles.caustics} />
          </div>
        </div>
      </div>

      {/* ---- bubbles drift up through everything ---- */}
      <div className={styles.bubbles}>
        {bubbles.map((bubble, index) => (
          <span
            key={index}
            className={styles.bubbleLane}
            style={
              {
                left: `${bubble.left}%`,
                "--size": `${bubble.size}px`,
                "--duration": `${bubble.duration}s`,
                "--delay": `${bubble.delay}s`,
                "--sway": `${bubble.sway}px`,
              } as React.CSSProperties
            }
          >
            <span className={styles.bubble} />
          </span>
        ))}
      </div>
    </div>
  );
}
