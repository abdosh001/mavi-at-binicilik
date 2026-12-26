"use client";

import React from "react";
import { BUSINESS, buildWhatsAppUrl } from "@/lib/business";
import { CONTENT, PHOTO_SLOTS, type Lang } from "@/lib/content";
import { ClockIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "./Icons";
import { PhotoFrame } from "./PhotoFrame";

interface HeroProps {
  lang: Lang;
}

export function Hero({ lang }: HeroProps) {
  const copy = CONTENT[lang].hero;
  const whatsappHref = buildWhatsAppUrl(copy.whatsappMessage);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-cream pt-28 pb-16 sm:pt-40 sm:pb-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-28 h-72 w-72 rounded-full border border-saddle/10 sm:right-[-5rem] sm:top-32 sm:h-[26rem] sm:w-[26rem]" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="hero-enter mx-auto max-w-3xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.26em] text-saddle">
            {copy.eyebrow}
          </p>

          <h1 className="mt-5 font-serif text-4xl leading-[1.08] font-medium tracking-tight text-navy sm:text-6xl lg:text-[68px]">
            {copy.title}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {copy.subtitle}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-navy px-7 py-3.5 text-sm font-medium tracking-wide text-cream shadow-sm transition-all hover:-translate-y-0.5 hover:bg-navy-light hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saddle sm:w-auto"
            >
              <WhatsAppIcon className="h-4 w-4 text-saddle-light" />
              <span>{copy.primaryCta}</span>
            </a>

            <a
              href={BUSINESS.phoneHref}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full border border-navy/25 bg-transparent px-7 py-3.5 text-sm font-medium tracking-wide text-navy transition-all hover:-translate-y-0.5 hover:border-saddle hover:bg-white/50 hover:text-saddle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saddle sm:w-auto"
            >
              <PhoneIcon className="h-4 w-4 text-saddle" />
              <span>
                {copy.secondaryCta} · {BUSINESS.phoneDisplay}
              </span>
            </a>
          </div>

          {/* Quiet factual meta strip */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted">
            <span className="inline-flex items-center gap-1.5">
              <ClockIcon className="h-3.5 w-3.5 text-saddle" />
              {copy.hoursBadge}
            </span>
            <span
              aria-hidden="true"
              className="hidden h-1 w-1 rounded-full bg-saddle/50 sm:inline-block"
            />
            <span className="inline-flex items-center gap-1.5">
              <MapPinIcon className="h-3.5 w-3.5 text-saddle" />
              {copy.locationBadge}
            </span>
          </div>
        </div>

        {/* Large editorial hero photo frame */}
        <div className="hero-enter mt-12 sm:mt-16" style={{ animationDelay: "120ms" }}>
          <PhotoFrame slot={PHOTO_SLOTS.hero} lang={lang} priority />
        </div>
      </div>
    </section>
  );
}
