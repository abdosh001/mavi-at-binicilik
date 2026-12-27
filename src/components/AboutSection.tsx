"use client";

import React from "react";
import { BUSINESS } from "@/lib/business";
import { CONTENT, PHOTO_SLOTS, type Lang } from "@/lib/content";
import { AccessibilityIcon, ArrowRightIcon, ClockIcon, MapPinIcon } from "./Icons";
import { PhotoFrame } from "./PhotoFrame";
import { Reveal } from "./Reveal";

interface AboutSectionProps { lang: Lang }

export function AboutSection({ lang }: AboutSectionProps) {
  const copy = CONTENT[lang].about;
  const [location, hours] = copy.highlights;

  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Intro */}
          <Reveal className="flex flex-col justify-between rounded-[2rem] bg-paper p-7 ring-1 ring-line sm:p-10 lg:col-span-7">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-azure">
                <span className="h-px w-6 bg-azure" />
                {copy.eyebrow}
              </p>
              <h2 className="mt-5 max-w-xl font-display text-[clamp(2.5rem,5.4vw,4.6rem)] leading-[0.98] tracking-[-0.015em] text-navy text-balance">
                {copy.title}
              </h2>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-stone sm:text-lg">{copy.paragraphs[0]}</p>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              <a
                href={BUSINESS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3.5 rounded-2xl bg-bone p-4 transition hover:bg-sky"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-azure shadow-sm"><MapPinIcon className="h-4 w-4" /></span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-stone">{location.label}</span>
                  <span className="mt-1 block text-sm font-semibold text-navy group-hover:underline group-hover:underline-offset-4">{location.value}</span>
                </span>
                <ArrowRightIcon className="mt-1 h-4 w-4 shrink-0 -rotate-45 text-stone transition group-hover:text-azure" />
              </a>
              <div className="flex items-start gap-3.5 rounded-2xl bg-bone p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-azure shadow-sm"><ClockIcon className="h-4 w-4" /></span>
                <span>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-stone">{hours.label}</span>
                  <span className="mt-1 block text-sm font-semibold text-navy">{hours.value}</span>
                </span>
              </div>
            </div>
          </Reveal>

          {/* Photo */}
          <Reveal delayMs={100} className="relative lg:col-span-5">
            <PhotoFrame
              slot={{ ...PHOTO_SLOTS.about, aspect: "aspect-[4/3] lg:aspect-auto lg:h-full" }}
              lang={lang}
              rounded="rounded-[2rem]"
              className="lg:min-h-[520px]"
            />
            <div className="absolute right-4 bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-midnight/70 p-4 text-white backdrop-blur-xl sm:right-auto sm:max-w-sm">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-clay-light"><AccessibilityIcon className="h-5 w-5" /></span>
              <p className="text-xs leading-relaxed text-white/85">{copy.accessibilityNote}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
