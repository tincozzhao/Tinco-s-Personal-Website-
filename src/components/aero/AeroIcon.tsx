import { useId } from "react";

/**
 * Hand-built glossy, skeuomorphic icons in the style of late-2000s desktop
 * software. Every icon is an inline SVG so it stays crisp at any size and
 * needs no extra downloads. Gradient ids are made unique per instance.
 */
export type AeroIconName =
  | "home"
  | "book"
  | "compass"
  | "gear"
  | "folder"
  | "photos"
  | "star"
  | "mail"
  | "globe"
  | "briefcase"
  | "camera"
  | "monitor";

interface AeroIconProps {
  name: AeroIconName;
  size?: number;
  className?: string;
  title?: string;
}

function gearPath(cx: number, cy: number, outer: number, inner: number, teeth: number) {
  const points: string[] = [];
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i += 1) {
    const a = i * step - Math.PI / 2;
    const corners = [
      [a - step * 0.3, inner],
      [a - step * 0.17, outer],
      [a + step * 0.17, outer],
      [a + step * 0.3, inner],
    ];
    corners.forEach(([angle, radius]) => {
      points.push(
        `${(cx + Math.cos(angle) * radius).toFixed(2)} ${(cy + Math.sin(angle) * radius).toFixed(2)}`,
      );
    });
  }
  return `M${points.join("L")}Z`;
}

const GEAR = gearPath(32, 31, 26, 20, 9);

export function AeroIcon({ name, size = 48, className, title }: AeroIconProps) {
  const raw = useId().replace(/[^a-zA-Z0-9]/g, "");
  const u = (key: string) => `${raw}-${key}`;
  const url = (key: string) => `url(#${u(key)})`;

  const shared = (
    <>
      <linearGradient id={u("gloss")} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
        <stop offset="1" stopColor="#fff" stopOpacity="0.05" />
      </linearGradient>
      <radialGradient id={u("floor")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#00334d" stopOpacity="0.35" />
        <stop offset="1" stopColor="#00334d" stopOpacity="0" />
      </radialGradient>
    </>
  );

  const floor = <ellipse cx="32" cy="59" rx="22" ry="3.6" fill={url("floor")} />;

  let defs: React.ReactNode = null;
  let body: React.ReactNode = null;

  switch (name) {
    case "home":
      defs = (
        <>
          <linearGradient id={u("roof")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7fdcff" />
            <stop offset="1" stopColor="#0b6fc4" />
          </linearGradient>
          <linearGradient id={u("wall")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#cfe6f5" />
          </linearGradient>
          <linearGradient id={u("door")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#b9f36a" />
            <stop offset="1" stopColor="#3c9a12" />
          </linearGradient>
        </>
      );
      body = (
        <>
          <path d="M14 30h36v22a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3Z" fill={url("wall")} stroke="#7aa7c7" strokeWidth="1.2" />
          <rect x="27" y="38" width="10" height="17" rx="2" fill={url("door")} stroke="#2d7a0c" strokeWidth="0.8" />
          <rect x="17.5" y="35" width="7" height="7" rx="1.2" fill="#7fd4ff" stroke="#3b88bb" strokeWidth="0.8" />
          <rect x="39.5" y="35" width="7" height="7" rx="1.2" fill="#7fd4ff" stroke="#3b88bb" strokeWidth="0.8" />
          <path d="M6 32 32 9l26 23a2.5 2.5 0 0 1-3.4 3.6L32 16 9.4 35.6A2.5 2.5 0 0 1 6 32Z" fill={url("roof")} stroke="#095996" strokeWidth="1" />
          <path d="M10 31 32 12l22 19-22-15Z" fill="#fff" opacity="0.55" />
        </>
      );
      break;
    case "book":
      defs = (
        <>
          <linearGradient id={u("cover")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4fd2a8" />
            <stop offset="1" stopColor="#0a7c64" />
          </linearGradient>
          <linearGradient id={u("page")} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#dfeef7" />
          </linearGradient>
          <linearGradient id={u("pageR")} x1="1" y1="0" x2="0" y2="0">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#dfeef7" />
          </linearGradient>
        </>
      );
      body = (
        <>
          <path d="M4 18c9-3 19-2 28 3 9-5 19-6 28-3v34c-9-3-19-2-28 3-9-5-19-6-28-3Z" fill={url("cover")} stroke="#075a48" strokeWidth="1" />
          <path d="M7 15c8-2 17-1 24 4v33c-7-4-16-5-24-3Z" fill={url("page")} stroke="#9bbdd3" strokeWidth="0.8" />
          <path d="M57 15c-8-2-17-1-24 4v33c7-4 16-5 24-3Z" fill={url("pageR")} stroke="#9bbdd3" strokeWidth="0.8" />
          <path d="M11 23c5-1 10 0 15 2M11 29c5-1 10 0 15 2M11 35c5-1 10 0 15 2M38 25c5-2 10-3 15-2M38 31c5-2 10-3 15-2M38 37c5-2 10-3 15-2" stroke="#8fb3cc" strokeWidth="1.3" strokeLinecap="round" fill="none" />
          <path d="M46 8h6v16l-3-2.5-3 2.5Z" fill="#ff5d7a" stroke="#c0254a" strokeWidth="0.8" />
          <path d="M7 15c8-2 17-1 24 4v8C24 22 15 21 7 23Z" fill="#fff" opacity="0.5" />
        </>
      );
      break;
    case "compass":
      defs = (
        <>
          <linearGradient id={u("ring")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.5" stopColor="#a9c3d6" />
            <stop offset="1" stopColor="#e9f3fa" />
          </linearGradient>
          <radialGradient id={u("face")} cx="0.45" cy="0.35" r="0.7">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#bfe6ff" />
          </radialGradient>
        </>
      );
      body = (
        <>
          <circle cx="32" cy="31" r="27" fill={url("ring")} stroke="#6f93ad" strokeWidth="1" />
          <circle cx="32" cy="31" r="21" fill={url("face")} stroke="#86aac2" strokeWidth="1" />
          <path d="M32 12v4M32 46v4M13 31h4M47 31h4" stroke="#4d7894" strokeWidth="2" strokeLinecap="round" />
          <path d="M32 14 38 31H26Z" fill="#ff4a5f" stroke="#b81d33" strokeWidth="0.8" />
          <path d="M32 48 26 31h12Z" fill="#2f8fe0" stroke="#145a99" strokeWidth="0.8" />
          <circle cx="32" cy="31" r="3.4" fill="#fff" stroke="#6b8aa0" />
          <ellipse cx="32" cy="17" rx="17" ry="8" fill={url("gloss")} opacity="0.75" />
        </>
      );
      break;
    case "gear":
      defs = (
        <linearGradient id={u("gear")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c8f76b" />
          <stop offset="1" stopColor="#3a9612" />
        </linearGradient>
      );
      body = (
        <>
          <path d={GEAR} fill={url("gear")} stroke="#2c7409" strokeWidth="1.2" strokeLinejoin="round" />
          <circle cx="32" cy="31" r="9" fill="#e9fbff" stroke="#2c7409" strokeWidth="1.2" />
          <circle cx="32" cy="31" r="4.5" fill="#43b7f0" stroke="#1a6fa8" />
          <ellipse cx="30" cy="17" rx="15" ry="7" fill={url("gloss")} opacity="0.6" />
        </>
      );
      break;
    case "folder":
      defs = (
        <>
          <linearGradient id={u("back")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f6cf55" />
            <stop offset="1" stopColor="#d18f12" />
          </linearGradient>
          <linearGradient id={u("front")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffe98f" />
            <stop offset="1" stopColor="#f0ab26" />
          </linearGradient>
        </>
      );
      body = (
        <>
          <path d="M6 16a4 4 0 0 1 4-4h13l5 5h26a4 4 0 0 1 4 4v28H6Z" fill={url("back")} stroke="#b27708" strokeWidth="1" />
          <rect x="12" y="17" width="40" height="26" rx="1.5" fill="#fff" stroke="#c8d6e0" transform="rotate(-3 32 30)" />
          <rect x="14" y="20" width="38" height="24" rx="1.5" fill="#eaf6ff" stroke="#b9cfdf" transform="rotate(4 32 30)" />
          <path d="M3 27a3 3 0 0 1 3-3h52a3 3 0 0 1 3 3l-3 24a4 4 0 0 1-4 3.5H10A4 4 0 0 1 6 51Z" fill={url("front")} stroke="#c08510" strokeWidth="1" />
          <path d="M6 25h52a2 2 0 0 1 2 2l-.8 6c-8 2-17 3-27 3S13 35 5 33l-.8-6A2 2 0 0 1 6 25Z" fill={url("gloss")} opacity="0.75" />
        </>
      );
      break;
    case "photos":
      defs = (
        <>
          <linearGradient id={u("sky")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1f8fff" />
            <stop offset="1" stopColor="#9fe2ff" />
          </linearGradient>
          <linearGradient id={u("hill")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9ef04a" />
            <stop offset="1" stopColor="#2f8f0e" />
          </linearGradient>
        </>
      );
      body = (
        <>
          <rect x="10" y="10" width="40" height="34" rx="2" fill="#fff" stroke="#a9bfcf" transform="rotate(-9 30 27)" />
          <g transform="rotate(6 34 34)">
            <rect x="12" y="16" width="44" height="38" rx="2.5" fill="#fff" stroke="#97b1c4" />
            <rect x="16" y="20" width="36" height="25" fill={url("sky")} />
            <path d="M16 39c8-6 15-6 22-2 5-3 9-3 14-1v9H16Z" fill={url("hill")} />
            <circle cx="44" cy="27" r="3.5" fill="#fff8c4" />
            <ellipse cx="25" cy="27" rx="5" ry="2" fill="#fff" opacity="0.85" />
          </g>
        </>
      );
      break;
    case "star":
      defs = (
        <linearGradient id={u("star")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff59a" />
          <stop offset="1" stopColor="#f39c00" />
        </linearGradient>
      );
      body = (
        <>
        <path d="M32 5l7.6 15.6 17.2 2.5-12.4 12.1 2.9 17.1L32 44.2l-15.3 8.1 2.9-17.1L7.2 23.1l17.2-2.5Z" fill={url("star")} stroke="#c06f00" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M32 9l6 12.4 13.6 2c-6 3-13 4.6-19.6 4.6S18.4 26.4 12.4 23.4l13.6-2Z" fill={url("gloss")} opacity="0.8" />
        </>
      );
      break;
    case "mail":
      defs = (
        <>
          <linearGradient id={u("env")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#cfe3f2" />
          </linearGradient>
          <linearGradient id={u("flap")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7fdcff" />
            <stop offset="1" stopColor="#1b86d6" />
          </linearGradient>
        </>
      );
      body = (
        <>
          <rect x="5" y="15" width="54" height="36" rx="4" fill={url("env")} stroke="#6d98ba" strokeWidth="1.2" />
          <path d="M6 48 25 32M58 48 39 32" stroke="#9dbad0" strokeWidth="1.4" />
          <path d="M6 18a3 3 0 0 1 3-3h46a3 3 0 0 1 3 3L35 36a5 5 0 0 1-6 0Z" fill={url("flap")} stroke="#0f5f9e" strokeWidth="1" />
          <path d="M9 16h46a3 3 0 0 1 3 3l-6 5c-6 2-13 3-20 3s-14-1-20-3l-6-5a3 3 0 0 1 3-3Z" fill={url("gloss")} opacity="0.7" />
        </>
      );
      break;
    case "globe":
      defs = (
        <>
          <radialGradient id={u("sea")} cx="0.38" cy="0.32" r="0.75">
            <stop offset="0" stopColor="#bdf3ff" />
            <stop offset="0.45" stopColor="#27a6ea" />
            <stop offset="1" stopColor="#0a4a99" />
          </radialGradient>
          <clipPath id={u("clip")}>
            <circle cx="32" cy="31" r="26" />
          </clipPath>
        </>
      );
      body = (
        <>
          <circle cx="32" cy="31" r="26" fill={url("sea")} stroke="#0a4a8a" strokeWidth="1" />
          <g clipPath={url("clip")} fill="#78d94a" stroke="#3c9618" strokeWidth="0.8" opacity="0.92">
            <path d="M14 18c5-4 12-4 15 0 2 3-1 6 2 9s1 7-3 8c-4 1-5 5-9 4s-3-6-6-8-3-9 1-13Z" />
            <path d="M38 12c5 0 9 3 11 7-3 1-4 4-7 3s-5-3-7-2-2-6 3-8Z" />
            <path d="M40 31c4-2 9 0 11 4 1 5-3 9-6 13-2 2-5 1-5-2s-3-5-3-8 1-6 3-7Z" />
          </g>
          <g clipPath={url("clip")} fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="0.8">
            <ellipse cx="32" cy="31" rx="11" ry="26" />
            <path d="M6 31h52M9 18h46M9 44h46" />
          </g>
          <ellipse cx="29" cy="15" rx="17" ry="8.5" fill={url("gloss")} opacity="0.85" />
        </>
      );
      break;
    case "briefcase":
      defs = (
        <linearGradient id={u("case")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5fc4ff" />
          <stop offset="1" stopColor="#0b57a8" />
        </linearGradient>
      );
      body = (
        <>
          <path d="M23 18v-4a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v4" fill="none" stroke="#3d6f95" strokeWidth="3.4" />
          <rect x="5" y="18" width="54" height="36" rx="6" fill={url("case")} stroke="#084a8f" strokeWidth="1.2" />
          <path d="M5 33h54" stroke="#084a8f" strokeWidth="1.2" />
          <rect x="27" y="29" width="10" height="8" rx="2" fill="#e8f6ff" stroke="#3d6f95" />
          <path d="M11 19h42a5 5 0 0 1 5 5v6c-8 2-17 3-26 3s-18-1-26-3v-6a5 5 0 0 1 5-5Z" fill={url("gloss")} opacity="0.7" />
        </>
      );
      break;
    case "camera":
      defs = (
        <>
          <linearGradient id={u("body")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f6fbff" />
            <stop offset="1" stopColor="#9fb6c8" />
          </linearGradient>
          <radialGradient id={u("lens")} cx="0.4" cy="0.35" r="0.7">
            <stop offset="0" stopColor="#c9f4ff" />
            <stop offset="0.5" stopColor="#1e8fd6" />
            <stop offset="1" stopColor="#062f66" />
          </radialGradient>
        </>
      );
      body = (
        <>
          <path d="M22 16l3-5h14l3 5" fill="#c3d4e0" stroke="#6b8aa0" />
          <rect x="5" y="16" width="54" height="36" rx="7" fill={url("body")} stroke="#6b8aa0" strokeWidth="1.2" />
          <circle cx="32" cy="34" r="13" fill="#5d7487" />
          <circle cx="32" cy="34" r="10.5" fill={url("lens")} />
          <circle cx="28" cy="30" r="2.6" fill="#fff" opacity="0.8" />
          <rect x="47" y="21" width="7" height="4" rx="1.5" fill="#ffe27a" stroke="#c99a1c" strokeWidth="0.6" />
          <path d="M12 17h40a6 6 0 0 1 6 6v3c-8 2-17 3-26 3S14 28 6 26v-3a6 6 0 0 1 6-6Z" fill={url("gloss")} opacity="0.75" />
        </>
      );
      break;
    case "monitor":
      defs = (
        <>
          <linearGradient id={u("frame")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f7fbff" />
            <stop offset="1" stopColor="#a7bccc" />
          </linearGradient>
          <linearGradient id={u("screen")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1781f2" />
            <stop offset="0.65" stopColor="#7fd8ff" />
            <stop offset="0.66" stopColor="#7fd64a" />
            <stop offset="1" stopColor="#2f8f0e" />
          </linearGradient>
        </>
      );
      body = (
        <>
          <path d="M24 46h16l3 8H21Z" fill={url("frame")} stroke="#6b8aa0" />
          <rect x="4" y="9" width="56" height="38" rx="4" fill={url("frame")} stroke="#6b8aa0" strokeWidth="1.2" />
          <rect x="8" y="13" width="48" height="29" rx="1.5" fill={url("screen")} />
          <ellipse cx="22" cy="21" rx="7" ry="2.4" fill="#fff" opacity="0.85" />
        </>
      );
      break;
  }

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title && <title>{title}</title>}
      <defs>
        {shared}
        {defs}
      </defs>
      {floor}
      {body}
    </svg>
  );
}
