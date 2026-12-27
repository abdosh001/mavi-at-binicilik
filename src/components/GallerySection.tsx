"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { assetPath } from "@/lib/business";
import { CONTENT, PHOTO_SLOTS, type Lang, type PhotoSlotSpec } from "@/lib/content";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon, ExpandIcon } from "./Icons";
import { PhotoFrame } from "./PhotoFrame";
import { Reveal } from "./Reveal";

interface GallerySectionProps {
  lang: Lang;
}

type FilterKey = "all" | PhotoSlotSpec["category"];

const GALLERY_SLOTS: PhotoSlotSpec[] = [
  PHOTO_SLOTS.gallery1,
  PHOTO_SLOTS.gallery2,
  PHOTO_SLOTS.gallery3,
  PHOTO_SLOTS.gallery4,
  PHOTO_SLOTS.gallery5,
  PHOTO_SLOTS.gallery6,
  PHOTO_SLOTS.gallery7,
  PHOTO_SLOTS.gallery8,
  PHOTO_SLOTS.gallery9,
];

/** Bento spans for the 9-photo "all" view on a 4-column grid. */
const BENTO_SPANS = [
  "col-span-2 row-span-2",
  "",
  "",
  "",
  "",
  "md:row-span-2",
  "md:col-span-2",
  "md:row-span-2",
  "md:col-span-2",
];

const FILTER_KEYS: FilterKey[] = ["all", "horses", "grounds", "hotel", "dining", "events"];

export function GallerySection({ lang }: GallerySectionProps) {
  const copy = CONTENT[lang].gallery;
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const visibleSlots =
    activeFilter === "all" ? GALLERY_SLOTS : GALLERY_SLOTS.filter((slot) => slot.category === activeFilter);
  const isBento = activeFilter === "all";
  const lightboxSlot = lightboxIndex !== null ? visibleSlots[lightboxIndex] : null;

  const close = useCallback(() => {
    setLightboxIndex(null);
    triggerRef.current?.focus();
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => {
      setLightboxIndex((i) => (i === null ? i : (i + dir + visibleSlots.length) % visibleSlots.length));
    },
    [visibleSlots.length]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lightboxCloseRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, close, step]);

  return (
    <section id="gallery" className="scroll-mt-24 bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-azure">
              <span className="h-px w-6 bg-azure" />
              {copy.eyebrow}
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.5rem,5.4vw,4.6rem)] leading-[0.98] tracking-[-0.015em] text-navy">
              {copy.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-stone sm:text-lg">{copy.subtitle}</p>
          </div>

          <div
            role="group"
            aria-label={copy.title}
            className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0 lg:justify-end"
          >
            <div className="flex gap-1 rounded-full bg-bone p-1 ring-1 ring-line">
              {FILTER_KEYS.map((key) => {
                const selected = activeFilter === key;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveFilter(key)}
                    className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold whitespace-nowrap transition-all duration-300 ${
                      selected ? "bg-navy text-white shadow-md" : "text-stone hover:bg-white hover:text-navy"
                    }`}
                  >
                    {copy.filters[key]}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div
          aria-live="polite"
          className={`mt-12 grid gap-3 sm:gap-4 ${
            isBento
              ? "grid-cols-2 auto-rows-[150px] sm:auto-rows-[200px] md:grid-flow-dense md:grid-cols-4 md:auto-rows-[210px]"
              : "grid-cols-2 md:grid-cols-3"
          }`}
        >
          {visibleSlots.map((slot, index) => {
            const caption = lang === "tr" ? slot.labelTr : slot.labelEn;
            const note = lang === "tr" ? slot.noteTr : slot.noteEn;
            return (
              <button
                key={`${activeFilter}-${slot.id}`}
                type="button"
                onClick={(event) => {
                  if (!slot.src) return;
                  triggerRef.current = event.currentTarget;
                  setLightboxIndex(index);
                }}
                aria-label={caption}
                style={{ animationDelay: `${index * 50}ms` }}
                className={`gallery-item-enter group relative block h-full w-full overflow-hidden rounded-3xl text-left ${
                  isBento ? BENTO_SPANS[index] ?? "" : ""
                }`}
              >
                <PhotoFrame
                  slot={{ ...slot, aspect: isBento ? "h-full w-full" : "aspect-[4/3]" }}
                  lang={lang}
                  rounded="rounded-3xl"
                />
                <span className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-t from-midnight/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="pointer-events-none absolute right-3 bottom-3 left-3 flex translate-y-2 items-center justify-between gap-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="truncate text-sm font-semibold text-white">{note}</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/90 text-navy"><ExpandIcon className="h-3.5 w-3.5" /></span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {lightboxSlot?.src && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lang === "tr" ? lightboxSlot.labelTr : lightboxSlot.labelEn}
          onClick={close}
          className="menu-enter fixed inset-0 z-50 flex flex-col items-center justify-center bg-midnight/95 p-4 backdrop-blur-md sm:p-10"
        >
          <div className="absolute top-4 right-4 left-4 flex items-center justify-between text-white sm:top-6 sm:right-6 sm:left-6">
            <span className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold tabular-nums">
              {lightboxIndex + 1} / {visibleSlots.length}
            </span>
            <button
              ref={lightboxCloseRef}
              type="button"
              onClick={close}
              aria-label={lang === "tr" ? "Kapat" : "Close"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white hover:text-navy"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          <figure key={lightboxSlot.id} onClick={(e) => e.stopPropagation()} className="lightbox-enter flex max-w-5xl flex-col items-center">
            <img
              src={assetPath(lightboxSlot.src)}
              alt={lang === "tr" ? lightboxSlot.labelTr : lightboxSlot.labelEn}
              className="max-h-[76vh] w-auto rounded-3xl object-contain shadow-2xl"
            />
            <figcaption className="mt-4 text-center text-sm text-white/80">
              {lang === "tr" ? lightboxSlot.labelTr : lightboxSlot.labelEn}
            </figcaption>
          </figure>

          {visibleSlots.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); step(-1); }}
                aria-label={lang === "tr" ? "Önceki fotoğraf" : "Previous photo"}
                className="absolute left-3 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white hover:text-navy sm:left-6"
              >
                <ChevronLeftIcon className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); step(1); }}
                aria-label={lang === "tr" ? "Sonraki fotoğraf" : "Next photo"}
                className="absolute right-3 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white hover:text-navy sm:right-6"
              >
                <ChevronRightIcon className="h-5 w-5" />
              </button>
            </>
          )}
        </div>
      )}
    </section>
  );
}
