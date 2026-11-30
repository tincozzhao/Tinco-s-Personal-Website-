"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { asset } from "@/lib/asset";
import { Fish, type FishKind } from "./Fish";
import { Reef } from "./Reef";
import styles from "./AeroBackground.module.css";
import ocean from "./Ocean.module.css";

gsap.registerPlugin(ScrollTrigger);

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

/* ---------- fish lanes (top is % of the water column) ---------- */

type Lane = {
  top: number;
  kind: FishKind;
  size: number;
  swim: number;
  delay: number;
  dir: "left" | "right";
  far?: boolean;
  school?: boolean;
  mobile?: "hide";
  rest: number;
};

const lanes: Lane[] = [
  { top: 10, kind: "yellowTang", size: 4.6, swim: 64, delay: -12, dir: "right", rest: 12 },
  { top: 14, kind: "tetra", size: 7, swim: 52, delay: -30, dir: "left", far: true, school: true, mobile: "hide", rest: 70 },
  { top: 19, kind: "blueTang", size: 5.2, swim: 72, delay: -40, dir: "left", rest: 80 },
  { top: 25, kind: "butterfly", size: 3.8, swim: 80, delay: -6, dir: "right", far: true, mobile: "hide", rest: 30 },
  { top: 31, kind: "clown", size: 4.2, swim: 58, delay: -22, dir: "right", rest: 20 },
  { top: 37, kind: "yellowTang", size: 3.4, swim: 90, delay: -50, dir: "left", far: true, mobile: "hide", rest: 60 },
  { top: 44, kind: "tetra", size: 8, swim: 46, delay: -8, dir: "right", school: true, rest: 76 },
  { top: 52, kind: "butterfly", size: 4.4, swim: 68, delay: -34, dir: "left", rest: 40 },
  { top: 61, kind: "clown", size: 3.4, swim: 54, delay: -16, dir: "left", mobile: "hide", rest: 85 },
  { top: 73, kind: "tetra", size: 6, swim: 40, delay: -26, dir: "right", school: true, far: true, rest: 8 },
];

function FishLane({ lane }: { lane: Lane }) {
  const fish = <Fish kind={lane.kind} className={ocean.fishBody} />;
  return (
    <div className={ocean.lane} style={{ top: `${lane.top}%` }} data-mobile={lane.mobile}>
      <div
        className={`${ocean.swimmer} ${lane.far ? ocean.far : ""}`}
        data-dir={lane.dir}
        style={
          {
            "--fish-size": `${lane.size}rem`,
            "--swim": `${lane.swim}s`,
            "--delay": `${lane.delay}s`,
            "--bob": `${4 + (lane.swim % 5)}s`,
            "--rest": `${lane.rest}vw`,
          } as React.CSSProperties
        }
      >
        <span className={ocean.bob}>
          {lane.school ? (
            <span className={ocean.school}>
              {Array.from({ length: 6 }, (_, i) => (
                <Fish key={i} kind={lane.kind} className={ocean.fishBody} />
              ))}
            </span>
          ) : (
            fish
          )}
        </span>
      </div>
    </div>
  );
}

export function AeroBackground() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const world = root.querySelector<HTMLElement>("[data-world]");
      const land = root.querySelector<HTMLElement>("[data-land]");
      if (!world || !land) return;

      const scrub = {
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.6,
      };
      // Sink from the hills, through open water, down to the reef.
      gsap.to(world, { yPercent: -200 / 3, ease: "none", scrollTrigger: scrub });
      // The hills photo lags a little as the water rises over it.
      gsap.to(land, { yPercent: 12, ease: "none", scrollTrigger: { ...scrub, end: "20% top" } });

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

  const hills = asset("/images/world/hills.webp");
  const hillsSmall = asset("/images/world/hills-sm.webp");

  return (
    <div className={styles.scene} ref={rootRef} aria-hidden="true">
      <div className={styles.world} data-world>
        {/* ---- above water: the hills photo ---- */}
        <div className={styles.land} data-land>
          <div className={styles.landInner} data-depth="14">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className={styles.landPhoto}
              src={hills}
              srcSet={`${hillsSmall} 960w, ${hills} 1920w`}
              sizes="100vw"
              alt=""
              width={1920}
              height={1080}
              fetchPriority="high"
            />
          </div>
          <span className={styles.sunGlow} />
        </div>

        {/* ---- the water ---- */}
        <div className={styles.water}>
          {/* surface: sky reflection, rolling waves and glints */}
          <div className={styles.surface}>
            <span className={styles.reflection} style={{ backgroundImage: `url(${hillsSmall})` }} />
            <span className={styles.glints} />
            <svg className={styles.waves} viewBox="0 0 2400 60" preserveAspectRatio="none">
              <defs>
                <linearGradient id="wave-front" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#e6fffb" />
                  <stop offset="0.25" stopColor="#7ff0ea" />
                  <stop offset="1" stopColor="#2fd0dc" stopOpacity="0" />
                </linearGradient>
              </defs>
              <g className={styles.waveBack}>
                <path d="M0 26C100 14 200 38 300 26s200-12 300 0 200 12 300 0 200-12 300 0 200 12 300 0 200-12 300 0 200 12 300 0 200-12 300 0V60H0Z" />
              </g>
              <g className={styles.waveFront}>
                <path d="M0 32C150 18 250 44 400 32s250-12 400 0 250 12 400 0 250-12 400 0 250 12 400 0 250-12 400 0V60H0Z" fill="url(#wave-front)" />
                <path className={styles.waveShine} d="M0 32C150 18 250 44 400 32s250-12 400 0 250 12 400 0 250-12 400 0 250 12 400 0 250-12 400 0" />
              </g>
            </svg>
            <span className={`${styles.ripple} ${styles.rippleA}`} />
            <span className={`${styles.ripple} ${styles.rippleB}`} />
            <span className={`${styles.ripple} ${styles.rippleC}`} />
          </div>

          {/* under the surface */}
          <span className={styles.rays} />
          <span className={styles.caustics} style={{ backgroundImage: `url(${asset("/images/world/caustics.webp")})` }} />
          <span
            className={`${styles.caustics} ${styles.causticsB}`}
            style={{ backgroundImage: `url(${asset("/images/world/caustics.webp")})` }}
          />
          <span className={styles.specks} />

          <div className={styles.fishLayer}>
            {lanes.map((lane, index) => (
              <FishLane key={index} lane={lane} />
            ))}
          </div>

          {/* the reef: the bottom of the page */}
          <div className={styles.reef} data-depth="10">
            <Reef />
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
