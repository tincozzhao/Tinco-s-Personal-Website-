"use client";

import { useEffect, useRef } from "react";
import type { Chapter, Project, SiteContent } from "@/content/siteContent";
import { asset, thumb } from "@/lib/asset";
import {
  AeroDialog,
  AeroWindow,
  GlassPanel,
  GlossTag,
  GlossyLink,
  GlossyPhoto,
  MonogramOrb,
  trackGloss,
} from "./Aero";
import { AeroIcon, type AeroIconName } from "./AeroIcon";
import { ClockGadget, useNow } from "./Clock";
import { PhotoViewer, type GalleryPhoto } from "./Photos";
import styles from "./World.module.css";

export interface NavItem {
  id: string;
  label: string;
  icon: AeroIconName;
  tip: string;
}

/* ---------- welcome screen ---------- */

export const ENTERED_KEY = "tz-world-entered";

export function Splash({
  name,
  monogram,
  onEnter,
}: {
  name: string;
  monogram: string;
  onEnter: () => void;
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    buttonRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div className={styles.splash} role="dialog" aria-modal="true" aria-label={`Welcome to ${name}'s website`} data-splash>
      <div className={styles.splashCard}>
        <MonogramOrb text={monogram} size={132} className={styles.splashOrb} />
        <p className={styles.splashName}>{name}</p>
        <button ref={buttonRef} type="button" className={styles.splashButton} onClick={onEnter} onPointerMove={trackGloss}>
          <span>enter {name.split(" ")[0].toLowerCase()}&apos;s world</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="11" />
            <path d="M10 7.5 15 12l-5 4.5" />
          </svg>
        </button>
      </div>
    </div>
  );
}

/* ---------- sticky tab bar ---------- */

export function NavBar({
  items,
  active,
  monogram,
  name,
  badge,
}: {
  items: NavItem[];
  active: string;
  monogram: string;
  name: string;
  badge: string;
}) {
  const navRef = useRef<HTMLElement>(null);

  // keep the active tab visible inside the horizontally scrolling bar on phones
  useEffect(() => {
    const tab = navRef.current?.querySelector<HTMLElement>('[aria-current="true"]');
    const list = navRef.current?.querySelector<HTMLElement>("ul");
    if (!tab || !list || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: tab.offsetLeft - list.clientWidth / 2 + tab.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  return (
    <header className={styles.navBar}>
      <a className={styles.brand} href="#home" aria-label={`${name}, back to the top`}>
        <MonogramOrb text={monogram} size={40} />
        <span className={styles.brandText}>
          <strong>{name.split(" ")[0].toLowerCase()}&apos;s world</strong>
          <small>{name}</small>
        </span>
      </a>
      <nav aria-label="Main navigation" ref={navRef} className={styles.tabsNav}>
        <ul className={styles.tabs}>
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={styles.tab}
                aria-current={active === item.id ? "true" : undefined}
                onPointerMove={trackGloss}
              >
                <AeroIcon name={item.icon} size={22} />
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className={styles.pageBadge} aria-live="polite">
        <span>you are here:</span>
        <strong>{badge}</strong>
      </div>
    </header>
  );
}

/* ---------- homepage ---------- */

export function Hero({
  content,
  items,
  avatar,
}: {
  content: SiteContent;
  items: NavItem[];
  avatar: GalleryPhoto;
}) {
  const [first, ...rest] = content.name.split(" ");
  const last = rest.join(" ");

  return (
    <section className={styles.hero} id="home" data-section data-year={content.chapters[0].yearLabel} aria-labelledby="hero-name">
      <div className={styles.heroMain}>
        <h1 className={styles.heroName} id="hero-name" data-hero-name>
          <span className={styles.heroFirst}>
            hi, i&apos;m {first.toLowerCase()}!
          </span>
          <span className={styles.heroLast}>welcome to my little corner of the internet :)</span>
          <span className={styles.srOnly}> ({first} {last})</span>
        </h1>

        <GlassPanel className={styles.heroIntro} data-hero-intro>
          <span className={styles.avatarBubble} aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(thumb(avatar.src))} alt="" width={160} height={160} />
          </span>
          <div>
            <p className={styles.heroIntroLabel}>
              <AeroIcon name="star" size={18} /> a little about me
            </p>
            <p className={styles.heroIntroText}>{content.introduction}</p>
          </div>
          <span className={styles.droplet} style={{ top: "-0.7rem", right: "18%" }} aria-hidden="true" />
          <span className={styles.droplet} style={{ bottom: "1.2rem", right: "-0.5rem", scale: "0.6" }} aria-hidden="true" />
        </GlassPanel>

        <div className={styles.heroActions} data-hero-intro>
          <GlossyLink href={`#${content.chapters[0].id}`} variant="lime" size="lg" icon="book">
            read my story
          </GlossyLink>
          <GlossyLink href="#projects" variant="aqua" size="lg" icon="folder">
            stuff i&apos;ve made
          </GlossyLink>
        </div>
      </div>

      <aside className={styles.heroSide} aria-label="Explore the site" data-float>
        <AeroWindow title="quick links" icon="monitor" collapsible={false} className={styles.desktopWindow}>
          <ul className={styles.desktopIcons}>
            {items
              .filter((item) => item.id !== "home")
              .map((item) => (
                <li key={item.id} data-desktop-icon>
                  <a href={`#${item.id}`} className={styles.desktopIcon} data-tip={item.tip}>
                    <span className={styles.desktopIconArt}>
                      <AeroIcon name={item.icon} size={56} />
                    </span>
                    <span className={styles.desktopIconLabel}>{item.label}</span>
                  </a>
                </li>
              ))}
          </ul>
        </AeroWindow>
        <ClockGadget />
      </aside>

      <a className={styles.scrollCue} href={`#${content.chapters[0].id}`}>
        <span>{content.scrollPrompt}</span>
        <span className={styles.scrollBubble} aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </span>
      </a>
    </section>
  );
}

/* ---------- life chapters ---------- */

const chapterIcons: AeroIconName[] = ["book", "compass", "gear", "star"];

export function ChapterSection({
  chapter,
  index,
  onOpenPhoto,
}: {
  chapter: Chapter;
  index: number;
  onOpenPhoto: (photo: GalleryPhoto) => void;
}) {
  const titleLines = chapter.title.split("\n").filter((line) => line.trim().length > 0);
  const photos: GalleryPhoto[] = [
    {
      src: chapter.image.path,
      alt: chapter.image.alt,
      caption: `${chapter.yearLabel} · ${chapter.image.label}`,
      sticker: chapter.image.sticker,
    },
    { src: chapter.cameoImage.path, alt: chapter.cameoImage.alt, caption: chapter.cameoImage.label },
  ];

  return (
    <section
      className={styles.chapter}
      id={chapter.id}
      data-section
      data-year={chapter.yearLabel}
      data-theme={chapter.theme}
      aria-labelledby={`${chapter.id}-title`}
    >
      <AeroWindow
        title={chapter.eyebrow}
        icon={chapterIcons[index % chapterIcons.length]}
        className={styles.chapterWindow}
        bodyClassName={`${styles.chapterBody} ${index % 2 === 1 ? styles.chapterBodyFlip : ""}`}
      >
        <PhotoViewer photos={photos} onOpen={onOpenPhoto} label={`Photos from ${chapter.eyebrow}`} />
        <div className={styles.chapterText} data-reveal>
          <span className={styles.yearStamp}>{chapter.yearLabel}</span>
          <h2 className={styles.chapterTitle} id={`${chapter.id}-title`}>
            {titleLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
          <p className={styles.chapterStory}>{chapter.story}</p>
          <div className={styles.details}>
            <p className={styles.detailsLabel}>things i&apos;m into</p>
            <ul className={styles.tagList}>
              {chapter.highlights.map((highlight, highlightIndex) => (
                <GlossTag key={highlight} index={highlightIndex}>
                  {highlight}
                </GlossTag>
              ))}
            </ul>
          </div>
        </div>
      </AeroWindow>
    </section>
  );
}

/* ---------- projects ---------- */

export function ProjectsSection({
  projects,
  onSelect,
  year,
}: {
  projects: Project[];
  onSelect: (project: Project) => void;
  year?: string;
}) {
  return (
    <section className={styles.projects} id="projects" data-section data-year={year} aria-labelledby="projects-title">
      <AeroWindow title="stuff i've made" icon="folder" status={`${projects.length} projects`} bodyClassName={styles.projectsBody}>
        <h2 className={styles.sectionTitle} id="projects-title">
          cool stuff i&apos;ve done
        </h2>
        <ul className={styles.projectGrid}>
          {projects.map((project) => (
            <li key={project.id} data-reveal>
              <button
                type="button"
                className={styles.projectCard}
                onClick={() => onSelect(project)}
                onPointerMove={trackGloss}
                aria-haspopup="dialog"
              >
                <span className={styles.projectCardBar}>
                  <AeroIcon name="monitor" size={20} />
                  project #{project.number}
                </span>
                <GlossyPhoto
                  src={project.image.path ? asset(thumb(project.image.path)) : ""}
                  alt={project.image.alt}
                  className={styles.projectThumb}
                />
                <span className={styles.projectTitle}>{project.title}</span>
                <span className={styles.projectSummary}>{project.summary}</span>
                <span className={styles.projectOpen}>
                  read more
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </AeroWindow>
    </section>
  );
}

export function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const href = project?.moreInfoHref.trim() ?? "";
  return (
    <AeroDialog
      open={project !== null}
      onClose={onClose}
      title={project ? `project #${project.number} – ${project.title}` : "project"}
      icon="folder"
    >
      {project && (
        <div className={styles.projectDetail}>
          <div className={styles.projectDetailMedia}>
            {href ? (
              <a href={href} target="_blank" rel="noopener noreferrer" className={styles.projectDetailLink} aria-label={`Open ${project.title} website (opens in a new tab)`}>
                <GlossyPhoto src={asset(project.image.path)} alt={project.image.alt} loading="eager" />
              </a>
            ) : (
              <GlossyPhoto src={project.image.path ? asset(project.image.path) : ""} alt={project.image.alt} loading="eager" />
            )}
            {href && (
              <GlossyLink href={href} external variant="lime" icon="globe" className={styles.projectDetailButton}>
                check it out!
              </GlossyLink>
            )}
          </div>
          <div className={styles.projectDetailInfo}>
            <p className={styles.dialogEyebrow}>project #{project.number}</p>
            <h2 className={styles.dialogTitle}>{project.title}</h2>
            <dl className={styles.factGrid}>
              <div>
                <dt>the short version</dt>
                <dd>{project.summary}</dd>
              </div>
              <div>
                <dt>what i did</dt>
                <dd>{project.role}</dd>
              </div>
              <div className={styles.factWide}>
                <dt>tools i used</dt>
                <dd>
                  <ul className={styles.tagList}>
                    {project.tools.map((tool) => (
                      <GlossTag key={tool}>{tool}</GlossTag>
                    ))}
                  </ul>
                </dd>
              </div>
              <div className={styles.factWide}>
                <dt>how it went</dt>
                <dd>{project.outcome}</dd>
              </div>
            </dl>
          </div>
        </div>
      )}
    </AeroDialog>
  );
}

/* ---------- contact ---------- */

const socialIcons: Record<string, AeroIconName> = {
  linkedin: "briefcase",
  instagram: "camera",
};

export function ContactSection({ content }: { content: SiteContent }) {
  const contact = content.contact;
  const titleLines = contact.title.split("\n");
  return (
    <section className={styles.contact} id="contact" data-section data-year={content.chapters[content.chapters.length - 1].yearLabel} aria-labelledby="contact-title">
      <AeroWindow title={contact.eyebrow} icon="mail" bodyClassName={styles.contactBody}>
        <div className={styles.contactHead} data-reveal>
          <h2 className={styles.contactTitle} id="contact-title">
            {titleLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
        </div>
        <div className={styles.contactActions} data-reveal>
          <div className={styles.contactCard}>
            <span className={styles.contactAvatar} aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(thumb(content.chapters[content.chapters.length - 1].image.path))} alt="" width={120} height={120} loading="lazy" />
              <span className={styles.onlineDot} />
            </span>
            <span className={styles.contactCardText}>
              <strong>{content.name}</strong>
              <span>{contact.note}</span>
            </span>
          </div>
          <GlossyLink href={`mailto:${contact.emailLabel}`} variant="lime" size="lg" icon="mail" className={styles.emailButton}>
            {contact.emailLabel}
          </GlossyLink>
          <ul className={styles.socialList}>
            {contact.socialLinks.map((link) => (
              <li key={link.href}>
                <GlossyLink href={link.href} external variant="aqua" icon={socialIcons[link.label.toLowerCase()] ?? "globe"}>
                  {link.label}
                </GlossyLink>
              </li>
            ))}
          </ul>
        </div>
        <a className={styles.speechBubble} href="#projects" data-reveal>
          <span>psst!</span>
          go check out the stuff i&apos;ve made :)
        </a>
      </AeroWindow>
    </section>
  );
}

/* ---------- taskbar footer ---------- */

export function Taskbar({ name, monogram }: { name: string; monogram: string }) {
  const now = useNow();
  return (
    <footer className={styles.taskbar}>
      <a href="#home" className={styles.startOrb} data-tip="Back to the top">
        <MonogramOrb text={monogram} size={46} />
        <span className={styles.srOnly}>Back to the top</span>
      </a>
      <span className={styles.taskbarName}>{name}</span>
      <span className={styles.taskbarClock}>
        {now ? now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : " "}
      </span>
    </footer>
  );
}

/* ---------- the very bottom, down on the reef ---------- */

export function BottomSection({ year }: { year?: string }) {
  return (
    <section className={styles.bottomWrap} id="bottom" data-section data-year={year} aria-labelledby="bottom-title">
      <GlassPanel className={styles.bottom} data-reveal>
        <h2 className={styles.bottomTitle} id="bottom-title">
          you made it to the bottom :D
        </h2>
        <p className={styles.bottomNote}>thanks for stopping by!</p>
        <GlossyLink href="#home" variant="aqua" icon="home">
          back to the top
        </GlossyLink>
      </GlassPanel>
    </section>
  );
}
