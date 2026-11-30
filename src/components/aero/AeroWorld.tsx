"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Project, SiteContent } from "@/content/siteContent";
import { AeroBackground } from "./AeroBackground";
import { GalleryGrid, PhotoLightbox, type GalleryPhoto } from "./Photos";
import { AeroWindow } from "./Aero";
import {
  ChapterSection,
  BottomSection,
  ContactSection,
  ENTERED_KEY,
  Hero,
  NavBar,
  ProjectDialog,
  ProjectsSection,
  Splash,
  Taskbar,
  type NavItem,
} from "./Sections";
import { AeroIcon, type AeroIconName } from "./AeroIcon";
import styles from "./World.module.css";

gsap.registerPlugin(ScrollTrigger);

const chapterNavIcons: Record<string, AeroIconName> = {
  story: "book",
  about: "compass",
  work: "gear",
};

export function AeroWorld({ content }: { content: SiteContent }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [entered, setEntered] = useState<boolean | null>(null);
  const [active, setActive] = useState("home");
  const [badge, setBadge] = useState(content.chapters[0].yearLabel);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const presentChapter = content.chapters.find((chapter) => chapter.id === "present");
  const lifeChapters = content.chapters.filter((chapter) => chapter.id !== "present");
  const lastLifeYear = lifeChapters[lifeChapters.length - 1]?.yearLabel;

  /* every photo on the site, in story order, for the gallery + lightbox */
  const photos = useMemo<GalleryPhoto[]>(() => {
    const list: GalleryPhoto[] = [];
    content.chapters.forEach((chapter) => {
      list.push({ src: chapter.image.path, alt: chapter.image.alt, caption: `${chapter.yearLabel} · ${chapter.image.label}` });
      list.push({ src: chapter.cameoImage.path, alt: chapter.cameoImage.alt, caption: chapter.cameoImage.label });
    });
    content.projects.forEach((project) => {
      list.push({ src: project.image.path, alt: project.image.alt, caption: project.title });
    });
    content.album.forEach((image) => list.push({ src: image.path, alt: image.alt, caption: image.label }));
    return list.filter((photo) => photo.src);
  }, [content]);

  const navItems = useMemo<NavItem[]>(() => {
    const items: NavItem[] = [{ id: "home", label: "home", icon: "home", tip: "back to the top" }];
    lifeChapters.forEach((chapter) => {
      items.push({
        id: chapter.id,
        label: chapter.navLabel,
        icon: chapterNavIcons[chapter.id] ?? "star",
        tip: chapter.yearLabel,
      });
    });
    items.push({ id: "projects", label: "projects", icon: "folder", tip: "stuff i've made" });
    items.push({ id: "photos", label: "photos", icon: "photos", tip: "my photo album" });
    items.push({
      id: "contact",
      label: presentChapter?.navLabel ?? "say hi",
      icon: "mail",
      tip: "email, linkedin and instagram",
    });
    return items;
  }, [lifeChapters, presentChapter]);

  /* ---- welcome screen: once per browser session ---- */
  useEffect(() => {
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(ENTERED_KEY) === "1";
    } catch {
      /* storage blocked: just show the welcome screen */
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEntered(seen || window.location.hash.length > 1);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("splash-open", entered === false);
  }, [entered]);

  const enter = useCallback(() => {
    try {
      window.sessionStorage.setItem(ENTERED_KEY, "1");
    } catch {
      /* ignore */
    }
    const splash = document.querySelector<HTMLElement>("[data-splash]");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!splash || reduce) {
      setEntered(true);
      return;
    }
    gsap.to(splash, {
      opacity: 0,
      scale: 1.08,
      filter: "brightness(1.6) saturate(2)",
      duration: 0.7,
      ease: "power2.in",
      onComplete: () => setEntered(true),
    });
  }, []);

  /* ---- which section is on screen ---- */
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-section]"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const target = entry.target as HTMLElement;
          const id = target.id === "present" || target.id === "bottom" ? "contact" : target.id;
          setActive(id);
          if (target.dataset.year) setBadge(target.dataset.year);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  /* ---- entrance + scroll animations ---- */
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const heroLetters = root.querySelectorAll("[data-hero-name] > span");
      gsap.from(heroLetters, { y: 40, opacity: 0, scale: 0.9, duration: 1.1, stagger: 0.15, ease: "back.out(1.6)", delay: 0.15, clearProps: "transform,opacity" });
      gsap.from(root.querySelectorAll("[data-hero-intro]"), { y: 30, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out", delay: 0.45, clearProps: "transform,opacity" });
      gsap.from(root.querySelectorAll("[data-desktop-icon]"), { y: 18, opacity: 0, scale: 0.6, duration: 0.6, stagger: 0.07, ease: "back.out(2)", delay: 0.6, clearProps: "transform,opacity" });

      gsap.utils.toArray<HTMLElement>("main [data-window]", root).forEach((win) => {
        if (win.closest("#home")) return;
        gsap.from(win, {
          y: 60,
          scale: 0.94,
          opacity: 0,
          filter: "brightness(1.35) saturate(1.4)",
          duration: 0.9,
          ease: "power3.out",
          clearProps: "filter,transform,opacity",
          scrollTrigger: { trigger: win, start: "top 88%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]", root).forEach((piece) => {
        gsap.from(piece, {
          y: 24,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: piece, start: "top 92%", once: true },
        });
      });

      // the welcome window and gadgets bob gently, like they're floating on water
      gsap.to(root.querySelectorAll("[data-float]"), {
        y: -8,
        duration: 3.6,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.8,
      });
    });
    return () => media.revert();
  }, []);

  const openPhoto = useCallback(
    (photo: GalleryPhoto) => {
      const index = photos.findIndex((item) => item.src === photo.src);
      if (index >= 0) setLightboxIndex(index);
    },
    [photos],
  );

  const avatar = photos.find((photo) => photo.src.includes("boba")) ?? photos[0];

  return (
    <div className={styles.site} ref={rootRef}>
      <a className={styles.skipLink} href="#story" onClick={() => entered === false && enter()}>
        Skip to content
      </a>

      <AeroBackground />

      <NavBar items={navItems} active={active} monogram={content.monogram} name={content.name} badge={badge} />

      <main className={styles.main}>
        <Hero content={content} items={navItems} avatar={avatar} />

        {lifeChapters.map((chapter, index) => (
          <ChapterSection key={chapter.id} chapter={chapter} index={index} onOpenPhoto={openPhoto} />
        ))}

        <ProjectsSection projects={content.projects} onSelect={setSelectedProject} year={lastLifeYear} />

        <section className={styles.photos} id="photos" data-section data-year={lastLifeYear} aria-labelledby="photos-title">
          <AeroWindow title="my photo album" icon="photos" status={`${photos.length} pictures`} bodyClassName={styles.photosBody}>
            <h2 className={styles.sectionTitle} id="photos-title">
              <AeroIcon name="camera" size={28} /> some of my favorite memories
            </h2>
            <GalleryGrid photos={photos} onOpen={setLightboxIndex} />
          </AeroWindow>
        </section>

        {presentChapter && (
          <ChapterSection
            chapter={presentChapter}
            index={content.chapters.indexOf(presentChapter)}
            onOpenPhoto={openPhoto}
          />
        )}

        <ContactSection content={content} />
        <BottomSection year={presentChapter?.yearLabel} />
      </main>

      <Taskbar name={content.name} monogram={content.monogram} />

      <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />
      <PhotoLightbox
        photos={photos}
        index={lightboxIndex}
        onChange={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />

      {entered !== true && (
        <Splash name={content.name} monogram={content.monogram} onEnter={enter} />
      )}
    </div>
  );
}
