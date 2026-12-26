"use client";

import React, { useEffect, useState } from "react";
import { assetPath } from "@/lib/business";
import { CONTENT, PHOTO_SLOTS, type Lang, type PhotoSlotSpec } from "@/lib/content";
import { CloseIcon } from "./Icons";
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

export function GallerySection({ lang }: GallerySectionProps) {
  const copy = CONTENT[lang].gallery;
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [lightboxSlot, setLightboxSlot] = useState<PhotoSlotSpec | null>(null);

  useEffect(() => {
    if (!lightboxSlot) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxSlot(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxSlot]);

  const filterKeys: FilterKey[] = [
    "all",
    "horses",
    "grounds",
    "hotel",
    "dining",
    "events",
  ];

  const visibleSlots =
    activeFilter === "all"
      ? GALLERY_SLOTS
      : GALLERY_SLOTS.filter((slot) => slot.category === activeFilter);

  return (
    <section
      id="gallery"
      className="scroll-mt-24 border-t border-cream-border/70 bg-cream-warm/50 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-saddle">
              {copy.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-[1.15] font-medium text-navy sm:text-5xl">
              {copy.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {copy.subtitle}
            </p>
          </div>

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label={copy.title}
            className="flex flex-wrap gap-2"
          >
            {filterKeys.map((key) => {
              const selected = activeFilter === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(key)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                    selected
                      ? "bg-navy text-cream"
                      : "border border-cream-border bg-cream text-navy/75 hover:border-saddle hover:text-saddle"
                  }`}
                >
                  {copy.filters[key]}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Editorial Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleSlots.map((slot, index) => {
            const caption = lang === "tr" ? slot.labelTr : slot.labelEn;
            return (
              <Reveal key={slot.id} delayMs={index * 45}>
                <button
                  type="button"
                  onClick={() => slot.src && setLightboxSlot(slot)}
                  aria-label={caption}
                  className="group block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saddle"
                >
                  <PhotoFrame
                    slot={{ ...slot, aspect: "aspect-[4/3]" }}
                    lang={lang}
                  />
                  <p className="mt-2.5 text-xs tracking-wide text-muted transition-colors group-hover:text-navy">
                    {caption}
                  </p>
                </button>
              </Reveal>
            );
          })}
        </div>

        {copy.placeholderNotice ? (
          <p className="mt-8 text-center text-xs text-muted">
            {copy.placeholderNotice}
          </p>
        ) : null}
      </div>

      {/* Lightbox Modal */}
      {lightboxSlot?.src && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lang === "tr" ? lightboxSlot.labelTr : lightboxSlot.labelEn}
          onClick={() => setLightboxSlot(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/90 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-5xl"
          >
            <button
              type="button"
              onClick={() => setLightboxSlot(null)}
              aria-label={lang === "tr" ? "Kapat" : "Close"}
              className="absolute -top-12 right-0 inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 bg-navy/80 text-cream transition-colors hover:border-saddle-light hover:text-saddle-light"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
            <img
              src={assetPath(lightboxSlot.src)}
              alt={lang === "tr" ? lightboxSlot.labelTr : lightboxSlot.labelEn}
              className="max-h-[82vh] w-auto rounded-sm object-contain shadow-2xl"
            />
            <p className="mt-3 text-center text-sm text-cream/85">
              {lang === "tr" ? lightboxSlot.labelTr : lightboxSlot.labelEn}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
