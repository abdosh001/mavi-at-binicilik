"use client";

import React from "react";
import { assetPath } from "@/lib/business";
import type { Lang, PhotoSlotSpec } from "@/lib/content";
import { CONTENT } from "@/lib/content";
import { CameraIcon } from "./Icons";

interface PhotoFrameProps {
  slot: PhotoSlotSpec;
  lang: Lang;
  className?: string;
  rounded?: string;
  priority?: boolean;
  zoom?: boolean;
}

export function PhotoFrame({
  slot,
  lang,
  className = "",
  rounded = "rounded-3xl",
  priority = false,
  zoom = true,
}: PhotoFrameProps) {
  const label = lang === "tr" ? slot.labelTr : slot.labelEn;
  const note = lang === "tr" ? slot.noteTr : slot.noteEn;

  if (slot.src) {
    return (
      <figure className={`group/photo relative overflow-hidden bg-sky ${rounded} ${slot.aspect} ${className}`}>
        <img
          src={assetPath(slot.src)}
          alt={label}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className={`h-full w-full object-cover transition-transform duration-[900ms] ease-out ${
            zoom ? "group-hover/photo:scale-[1.04]" : ""
          }`}
        />
      </figure>
    );
  }

  return (
    <figure
      className={`photo-placeholder-surface relative flex items-center justify-center overflow-hidden border border-line bg-paper text-navy ${rounded} ${slot.aspect} ${className}`}
      aria-label={`${CONTENT[lang].placeholderTag}: ${label}`}
    >
      <div className="flex flex-col items-center px-6 py-8 text-center">
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-stone">
          <CameraIcon className="h-3.5 w-3.5" />
          {CONTENT[lang].placeholderTag}
        </span>
        <p className="font-display text-2xl">{label}</p>
        <p className="mt-2 max-w-xs text-sm text-stone">{note}</p>
      </div>
    </figure>
  );
}
