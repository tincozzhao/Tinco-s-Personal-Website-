"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AeroIcon, type AeroIconName } from "./AeroIcon";
import styles from "./Aero.module.css";

const cx = (...names: Array<string | false | null | undefined>) =>
  names.filter(Boolean).join(" ");

/** Moves a soft specular highlight to follow the pointer (sets --mx / --my). */
export function trackGloss(event: ReactPointerEvent<HTMLElement>) {
  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  target.style.setProperty("--mx", `${((event.clientX - rect.left) / rect.width) * 100}%`);
  target.style.setProperty("--my", `${((event.clientY - rect.top) / rect.height) * 100}%`);
}

/* ---------- glass panel ---------- */

export function GlassPanel({
  children,
  className,
  tone = "pearl",
  as: Tag = "div",
  ...rest
}: {
  children: ReactNode;
  className?: string;
  tone?: "pearl" | "aqua";
  as?: "div" | "section" | "aside" | "article";
} & React.HTMLAttributes<HTMLElement>) {
  return (
    <Tag className={cx(styles.panel, styles[`panel_${tone}`], className)} {...rest}>
      {children}
    </Tag>
  );
}

/* ---------- glossy buttons ---------- */

type Variant = "aqua" | "lime" | "pearl";

interface GlossyCommon {
  variant?: Variant;
  size?: "md" | "lg" | "sm";
  icon?: AeroIconName;
  className?: string;
  children: ReactNode;
}

export function GlossyButton({
  variant = "aqua",
  size = "md",
  icon,
  className,
  children,
  ...rest
}: GlossyCommon & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={cx(styles.glossy, styles[`glossy_${variant}`], styles[`glossy_${size}`], className)}
      onPointerMove={trackGloss}
      {...rest}
    >
      {icon && <AeroIcon name={icon} size={size === "lg" ? 30 : 22} className={styles.glossyIcon} />}
      <span className={styles.glossyLabel}>{children}</span>
    </button>
  );
}

export function GlossyLink({
  variant = "aqua",
  size = "md",
  icon,
  className,
  children,
  external,
  ...rest
}: GlossyCommon & AnchorHTMLAttributes<HTMLAnchorElement> & { external?: boolean }) {
  return (
    <a
      className={cx(styles.glossy, styles[`glossy_${variant}`], styles[`glossy_${size}`], className)}
      onPointerMove={trackGloss}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {icon && <AeroIcon name={icon} size={size === "lg" ? 30 : 22} className={styles.glossyIcon} />}
      <span className={styles.glossyLabel}>{children}</span>
      {external && <span className={styles.srOnly}> (opens in a new tab)</span>}
    </a>
  );
}

/* ---------- tags ---------- */

export function GlossTag({ children, index }: { children: ReactNode; index?: number }) {
  return (
    <li className={styles.tag}>
      {index !== undefined && <span className={styles.tagNumber}>{String(index + 1).padStart(2, "0")}</span>}
      {children}
    </li>
  );
}

/* ---------- monogram orb ---------- */

export function MonogramOrb({ text, size = 56, className }: { text: string; size?: number; className?: string }) {
  return (
    <span
      className={cx(styles.orb, className)}
      style={{ "--orb-size": `${size}px` } as CSSProperties}
      aria-hidden="true"
    >
      <span className={styles.orbText}>{text}</span>
    </span>
  );
}

/* ---------- window ---------- */

export function AeroWindow({
  title,
  icon,
  children,
  className,
  bodyClassName,
  collapsible = true,
  titleId,
  status,
}: {
  title: string;
  icon: AeroIconName;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  collapsible?: boolean;
  titleId?: string;
  status?: ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const bodyId = useId();

  return (
    <div className={cx(styles.window, collapsed && styles.windowCollapsed, className)} data-window>
      <div className={styles.titleBar}>
        <AeroIcon name={icon} size={26} className={styles.titleIcon} />
        <span className={styles.titleText} id={titleId}>
          {title}
        </span>
        {status && <span className={styles.titleStatus}>{status}</span>}
        {collapsible && (
          <button
            type="button"
            className={styles.chromeButton}
            aria-expanded={!collapsed}
            aria-controls={bodyId}
            onClick={() => {
              setCollapsed((value) => !value);
              // page height changed: let the scroll-linked scenery re-measure
              window.setTimeout(() => ScrollTrigger.refresh(), 500);
            }}
            data-tip={collapsed ? "Restore window" : "Minimize window"}
          >
            <span className={styles.srOnly}>{collapsed ? `Restore ${title}` : `Minimize ${title}`}</span>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              {collapsed ? <rect x="3.5" y="3.5" width="9" height="9" rx="1" /> : <path d="M3.5 11.5h9" />}
            </svg>
          </button>
        )}
      </div>
      <div className={styles.windowBodyWrap} id={bodyId} inert={collapsed}>
        <div className={cx(styles.windowBody, bodyClassName)}>{children}</div>
      </div>
    </div>
  );
}

/* ---------- modal dialog window ---------- */

export function AeroDialog({
  open,
  onClose,
  title,
  icon,
  children,
  className,
  onKeyDown,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  icon: AeroIconName;
  children: ReactNode;
  className?: string;
  onKeyDown?: (event: React.KeyboardEvent<HTMLDialogElement>) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [closing, setClosing] = useState(false);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setClosing(false);
      dialog.showModal();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const requestClose = useCallback(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      onClose();
      return;
    }
    setClosing(true);
    window.setTimeout(() => {
      setClosing(false);
      onClose();
    }, 220);
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      className={cx(styles.dialog, closing && styles.dialogClosing, className)}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) requestClose();
      }}
      onKeyDown={onKeyDown}
    >
      {open && (
        <div className={styles.dialogWindow}>
          <div className={styles.titleBar}>
            <AeroIcon name={icon} size={26} className={styles.titleIcon} />
            <span className={styles.titleText} id={titleId}>
              {title}
            </span>
            <button
              type="button"
              className={cx(styles.chromeButton, styles.closeButton)}
              onClick={requestClose}
              autoFocus
            >
              <span className={styles.srOnly}>Close {title}</span>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M4 4l8 8M12 4l-8 8" />
              </svg>
            </button>
          </div>
          <div className={styles.dialogBody}>{children}</div>
        </div>
      )}
    </dialog>
  );
}

/* ---------- photo frame ---------- */

export function GlossyPhoto({
  src,
  alt,
  className,
  sizes,
  loading = "lazy",
  fit = "cover",
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  loading?: "lazy" | "eager";
  fit?: "cover" | "contain";
}) {
  return (
    <span className={cx(styles.photo, fit === "contain" && styles.photoContain, className)}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} loading={loading} decoding="async" sizes={sizes} />
      ) : (
        <span className={styles.photoPlaceholder}>
          <AeroIcon name="photos" size={56} />
          <span>{alt}</span>
        </span>
      )}
      <span className={styles.photoGloss} aria-hidden="true" />
    </span>
  );
}

export { styles as aeroStyles, cx };
