"use client";

import React from "react";
import { CONTENT, PHOTO_SLOTS, type Lang } from "@/lib/content";
import { AccessibilityIcon, ArrowRightIcon } from "./Icons";
import { PhotoFrame } from "./PhotoFrame";
import { Reveal } from "./Reveal";

interface AboutSectionProps { lang: Lang }

export function AboutSection({ lang }: AboutSectionProps) {
  const copy = CONTENT[lang].about;

  return (
    <section id="about" className="scroll-mt-28 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-stretch gap-5 lg:grid-cols-12">
          {/* Editorial intro */}
          <Reveal className="flex flex-col justify-between rounded-[2rem] bg-paper p-7 ring-1 ring-line sm:p-11 lg:col-span-6">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-azure">
                <span className="h-px w-6 bg-azure" />
                {copy.eyebrow}
              </p>
              <h2 className="mt-5 max-w-lg font-display text-[clamp(2.5rem,5vw,4.4rem)] leading-[0.98] tracking-[-0.015em] text-navy text-balance">
                {copy.title}
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-stone sm:text-lg">
                {copy.paragraphs[0]}
              </p>
            </div>

            <div className="mt-10 space-y-6 border-t border-line pt-6">
              <div className="flex items-start gap-3 text-sm text-stone">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-bone text-azure">
                  <AccessibilityIcon className="h-4 w-4" />
                </span>
                <p className="leading-relaxed">{copy.accessibilityNote}</p>
              </div>

              <a
                href="#experiences"
                className="group inline-flex items-center gap-2 text-sm font-bold text-navy transition-colors hover:text-azure"
              >
                <span>{CONTENT[lang].nav.lessons}</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </Reveal>

          {/* Clean unobstructed farm photo */}
          <Reveal delayMs={100} className="lg:col-span-6">
            <PhotoFrame
              slot={{ ...PHOTO_SLOTS.about, aspect: "aspect-[4/3] lg:aspect-auto lg:h-full" }}
              lang={lang}
              rounded="rounded-[2rem]"
              className="lg:min-h-[480px]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
