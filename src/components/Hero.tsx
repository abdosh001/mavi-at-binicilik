"use client";

import React from "react";
import { assetPath, BUSINESS, buildWhatsAppUrl } from "@/lib/business";
import { CONTENT, type Lang } from "@/lib/content";
import { ArrowRightIcon, ClockIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

interface HeroProps { lang: Lang }

/** Splits the headline at the first comma so the second half can be set in italics. */
function splitTitle(title: string): [string, string] {
  const idx = title.indexOf(",");
  if (idx === -1) return [title, ""];
  return [title.slice(0, idx + 1), title.slice(idx + 1).trim()];
}

export function Hero({ lang }: HeroProps) {
  const copy = CONTENT[lang].hero;
  const whatsappHref = buildWhatsAppUrl(copy.whatsappMessage);
  const [lead, accent] = splitTitle(copy.title);
  const offerings = CONTENT[lang].about.highlights[2]?.value.split(",").map((s) => s.trim()) ?? [];

  return (
    <section id="top" className="relative">
      <div className="relative flex min-h-[100svh] flex-col overflow-hidden bg-midnight text-white lg:h-[100svh] lg:min-h-[680px] lg:max-h-[980px]">
        <img
          src={assetPath("/images/hero.webp")}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="hero-image absolute inset-0 h-full w-full object-cover"
        />
        <div className="hero-overlay pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pt-28 pb-8 sm:px-8 sm:pb-10">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="hero-enter lg:col-span-8">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-clay-light" />
                {copy.eyebrow}
              </p>
              <h1 className="mt-6 font-display text-[clamp(2.9rem,7.4vw,6.4rem)] leading-[0.95] tracking-[-0.02em] text-balance">
                {lead} {accent && <em className="text-azure-light">{accent}</em>}
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">{copy.subtitle}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-clay py-4 pr-4 pl-6 text-sm font-bold text-white shadow-[0_14px_34px_-14px_rgba(207,99,62,0.9)] transition hover:bg-[#b9532f]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  {copy.primaryCta}
                  <span className="ml-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/20 transition-transform group-hover:translate-x-0.5">
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </span>
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white hover:text-navy"
                >
                  {lang === "tr" ? "Mavi At’ı keşfedin" : "Discover Mavi At"}
                </a>
              </div>
            </div>

            {/* Quick facts card */}
            <div className="hero-enter-late lg:col-span-4">
              <div className="grid grid-cols-1 divide-y divide-white/10 overflow-hidden rounded-3xl border border-white/15 bg-midnight/40 backdrop-blur-xl sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:grid-cols-1 lg:divide-x-0 lg:divide-y">
                <a href={BUSINESS.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3.5 px-5 py-4 transition-colors hover:bg-white/10">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10"><MapPinIcon className="h-4 w-4 text-clay-light" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-white/55">Google Maps</span>
                    <span className="block truncate text-sm font-semibold group-hover:underline group-hover:underline-offset-4">{copy.locationBadge}</span>
                  </span>
                  <ArrowRightIcon className="h-4 w-4 -rotate-45 text-white/50 transition group-hover:text-white" />
                </a>
                <div className="flex items-center gap-3.5 px-5 py-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10"><ClockIcon className="h-4 w-4 text-clay-light" /></span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-white/55">{CONTENT[lang].contact.hoursLabel}</span>
                    <span className="block text-sm font-semibold">{copy.hoursBadge}</span>
                  </span>
                </div>
                <a href={BUSINESS.phoneHref} className="group flex items-center gap-3.5 px-5 py-4 transition-colors hover:bg-white/10">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10"><PhoneIcon className="h-4 w-4 text-clay-light" /></span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-white/55">{copy.secondaryCta}</span>
                    <span className="block text-sm font-semibold">{BUSINESS.phoneDisplay}</span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Offerings marquee */}
      <div className="marquee-wrap relative overflow-hidden border-b border-line bg-paper py-5" aria-hidden="true">
        <div className="marquee-track flex w-max items-center">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center">
              {[...offerings, copy.eyebrow, ...offerings, copy.eyebrow].map((item, i) => (
                <span key={`${dup}-${i}`} className="flex items-center whitespace-nowrap">
                  <span className="px-7 font-display text-2xl text-navy sm:text-3xl">{item}</span>
                  <img src={assetPath("/images/logo-mark-navy.webp")} alt="" className="h-5 w-auto opacity-30" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
