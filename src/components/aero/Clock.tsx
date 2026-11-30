"use client";

import { useEffect, useState } from "react";
import styles from "./World.module.css";

/** Current time, ticking every second; null until mounted (avoids SSR mismatch). */
export function useNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);
  return now;
}

/** A glassy analog clock gadget, like the ones that lived in the Vista sidebar. */
export function ClockGadget() {
  const now = useNow();
  const hours = now ? now.getHours() % 12 : 10;
  const minutes = now ? now.getMinutes() : 10;
  const seconds = now ? now.getSeconds() : 30;
  const hourAngle = hours * 30 + minutes * 0.5;
  const minuteAngle = minutes * 6 + seconds * 0.1;
  const secondAngle = seconds * 6;

  const label = now
    ? now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
    : "--:--";
  const date = now
    ? now.toLocaleDateString([], { weekday: "long", month: "short", day: "numeric" })
    : " ";

  return (
    <div className={styles.gadget}>
      <svg viewBox="0 0 120 120" className={styles.clockFace} role="img" aria-label={`Your local time: ${label}`}>
        <defs>
          <radialGradient id="clock-face" cx="0.45" cy="0.35" r="0.75">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.7" stopColor="#e6f6ff" />
            <stop offset="1" stopColor="#b9e2f7" />
          </radialGradient>
          <linearGradient id="clock-rim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.5" stopColor="#7cc9ee" />
            <stop offset="1" stopColor="#0b74c2" />
          </linearGradient>
          <linearGradient id="clock-gloss" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="56" fill="url(#clock-rim)" />
        <circle cx="60" cy="60" r="49" fill="url(#clock-face)" stroke="#8cc4e2" />
        {Array.from({ length: 12 }, (_, index) => (
          <line
            key={index}
            x1="60"
            y1={index % 3 === 0 ? 16 : 18}
            x2="60"
            y2="23"
            stroke={index % 3 === 0 ? "#0b5a96" : "#6aa6cc"}
            strokeWidth={index % 3 === 0 ? 3 : 1.6}
            strokeLinecap="round"
            transform={`rotate(${index * 30} 60 60)`}
          />
        ))}
        <line x1="60" y1="60" x2="60" y2="34" stroke="#0b3352" strokeWidth="4.5" strokeLinecap="round" transform={`rotate(${hourAngle} 60 60)`} />
        <line x1="60" y1="60" x2="60" y2="24" stroke="#1a5f8f" strokeWidth="3" strokeLinecap="round" transform={`rotate(${minuteAngle} 60 60)`} />
        <line x1="60" y1="68" x2="60" y2="20" stroke="#3cb514" strokeWidth="1.5" strokeLinecap="round" transform={`rotate(${secondAngle} 60 60)`} />
        <circle cx="60" cy="60" r="4" fill="#3cb514" stroke="#fff" />
        <ellipse cx="60" cy="34" rx="38" ry="22" fill="url(#clock-gloss)" opacity="0.7" />
      </svg>
      <div className={styles.gadgetText}>
        <strong>{label}</strong>
        <span>{date}</span>
      </div>
    </div>
  );
}
