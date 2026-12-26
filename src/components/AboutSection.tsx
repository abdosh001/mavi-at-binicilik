"use client";

import React from "react";
import { CONTENT, PHOTO_SLOTS, type Lang } from "@/lib/content";
import { PhotoFrame } from "./PhotoFrame";
import { Reveal } from "./Reveal";

interface AboutSectionProps {
  lang: Lang;
}

export function AboutSection({ lang }: AboutSectionProps) {
  const copy = CONTENT[lang].about;

  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-cream-border/70 bg-cream-warm/45 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial portrait frame */}
          <Reveal className="lg:col-span-5">
            <PhotoFrame slot={PHOTO_SLOTS.about} lang={lang} />
          </Reveal>

          {/* Story & verified visitor facts */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-saddle">
              {copy.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-[1.15] font-medium text-navy sm:text-5xl">
              {copy.title}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-[17px]">
              {copy.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Verified facts list */}
            <div className="mt-9 border-t border-cream-border pt-7">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-navy/60">
                {copy.highlightsTitle}
              </p>
              <dl className="mt-4 divide-y divide-cream-border/70">
                {copy.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="grid gap-1 py-3 sm:grid-cols-3 sm:gap-4"
                  >
                    <dt className="text-xs font-medium uppercase tracking-wider text-saddle">
                      {item.label}
                    </dt>
                    <dd className="text-sm text-navy sm:col-span-2">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs leading-relaxed text-muted">
                {copy.accessibilityNote}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
