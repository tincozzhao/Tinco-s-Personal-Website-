"use client";

import { useState } from "react";
import { asset, thumb } from "@/lib/asset";
import { AeroDialog, GlossyPhoto, trackGloss } from "./Aero";
import { AeroIcon } from "./AeroIcon";
import styles from "./World.module.css";

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption: string;
}

function Arrow({ direction }: { direction: "prev" | "next" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.arrowSvg}>
      <path d={direction === "prev" ? "M15 5 8 12l7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}

/**
 * A small "Photo Gallery"-style viewer: one big picture, glossy previous /
 * next buttons, a caption bar and a thumbnail strip.
 */
export function PhotoViewer({
  photos,
  onOpen,
  label,
}: {
  photos: GalleryPhoto[];
  onOpen: (photo: GalleryPhoto) => void;
  label: string;
}) {
  const [index, setIndex] = useState(0);
  const photo = photos[index];
  const go = (step: number) => setIndex((current) => (current + step + photos.length) % photos.length);

  return (
    <div className={styles.viewer} role="group" aria-roledescription="photo viewer" aria-label={label}>
      <button
        type="button"
        className={styles.viewerStage}
        onClick={() => onOpen(photo)}
        onPointerMove={trackGloss}
        data-tip="Open full size"
      >
        <span
          className={styles.viewerBackdrop}
          style={{ backgroundImage: photo.src ? `url(${asset(thumb(photo.src))})` : undefined }}
          aria-hidden="true"
        />
        {photos.map((item, itemIndex) => (
          <span
            key={item.src || itemIndex}
            className={styles.viewerSlide}
            data-active={itemIndex === index}
            aria-hidden={itemIndex !== index}
          >
            <GlossyPhoto src={item.src ? asset(item.src) : ""} alt={item.alt} fit="contain" className={styles.viewerPhoto} />
          </span>
        ))}
        <span className={styles.srOnly}>Open {photo.caption} full size</span>
      </button>

      <div className={styles.viewerBar}>
        <button type="button" className={styles.roundButton} onClick={() => go(-1)} aria-label="Previous photo">
          <Arrow direction="prev" />
        </button>
        <p className={styles.viewerCaption} aria-live="polite">
          <span>{photo.caption}</span>
          <small>
            {index + 1} of {photos.length}
          </small>
        </p>
        <button type="button" className={styles.roundButton} onClick={() => go(1)} aria-label="Next photo">
          <Arrow direction="next" />
        </button>
      </div>

      <div className={styles.viewerThumbs}>
        {photos.map((item, itemIndex) => (
          <button
            type="button"
            key={item.src || itemIndex}
            className={styles.viewerThumb}
            aria-pressed={itemIndex === index}
            aria-label={`Show ${item.caption}`}
            onClick={() => setIndex(itemIndex)}
          >
            {item.src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={asset(thumb(item.src))} alt="" loading="lazy" decoding="async" />
            ) : (
              <AeroIcon name="photos" size={32} />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Full-size photo window with keyboard (← →) navigation. */
export function PhotoLightbox({
  photos,
  index,
  onChange,
  onClose,
}: {
  photos: GalleryPhoto[];
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const open = index !== null;
  const photo = open ? photos[index] : null;
  const go = (step: number) => {
    if (index === null) return;
    onChange((index + step + photos.length) % photos.length);
  };

  return (
    <AeroDialog
      open={open}
      onClose={onClose}
      title={photo ? `Photo Gallery — ${photo.caption}` : "Photo Gallery"}
      icon="photos"
      className={styles.lightboxDialog}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") go(1);
        if (event.key === "ArrowLeft") go(-1);
      }}
    >
      {photo && (
        <div className={styles.lightbox}>
          <div className={styles.lightboxStage}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={photo.src} src={asset(photo.src)} alt={photo.alt} decoding="async" />
          </div>
          <div className={styles.viewerBar}>
            <button type="button" className={styles.roundButton} onClick={() => go(-1)} aria-label="Previous photo">
              <Arrow direction="prev" />
            </button>
            <p className={styles.viewerCaption} aria-live="polite">
              <span>{photo.caption}</span>
              <small>
                {(index ?? 0) + 1} of {photos.length} · use ← → keys
              </small>
            </p>
            <button type="button" className={styles.roundButton} onClick={() => go(1)} aria-label="Next photo">
              <Arrow direction="next" />
            </button>
          </div>
        </div>
      )}
    </AeroDialog>
  );
}

/** Grid of every photo on the site, opening the lightbox on click. */
export function GalleryGrid({ photos, onOpen }: { photos: GalleryPhoto[]; onOpen: (index: number) => void }) {
  return (
    <ul className={styles.galleryGrid}>
      {photos.map((photo, index) => (
        <li key={photo.src || index} data-reveal>
          <button
            type="button"
            className={styles.galleryItem}
            onClick={() => onOpen(index)}
            onPointerMove={trackGloss}
          >
            <GlossyPhoto src={photo.src ? asset(thumb(photo.src)) : ""} alt={photo.alt} className={styles.galleryPhoto} />
            <span className={styles.galleryCaption}>{photo.caption}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
