"use client";

import React from "react";
import { assetPath, BUSINESS, buildWhatsAppUrl } from "@/lib/business";
import { CONTENT, type Lang } from "@/lib/content";
import { ArrowRightIcon, ArrowUpRightIcon, MapPinIcon, WhatsAppIcon } from "./Icons";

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

  return (
    <section id="top" className="relative">
      <div className="relative flex min-h-[100svh] flex-col overflow-hidden bg-midnight text-white lg:h-[100svh] lg:min-h-[680px] lg:max-h-[960px]">
        <img
          src={assetPath("/images/hero.webp")}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="hero-image absolute inset-0 h-full w-full object-cover"
        />
        <div className="hero-overlay pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pt-28 pb-10 sm:px-8 sm:pb-14">
          <div className="hero-enter max-w-3xl">
            <a
              href={BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-midnight/35 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/95 backdrop-blur-md transition hover:border-white/45 hover:bg-midnight/55"
            >
              <MapPinIcon className="h-3.5 w-3.5 text-clay-light" />
              <span>{copy.eyebrow}</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5 text-white/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </a>

            <h1 className="mt-6 font-display text-[clamp(3rem,7.4vw,6.4rem)] leading-[0.95] tracking-[-0.02em] text-balance">
              {lead} {accent && <em className="text-azure-light">{accent}</em>}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              {copy.subtitle}
            </p>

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
                href="#experiences"
                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white hover:text-navy"
              >
                {lang === "tr" ? "Mavi At’ı keşfedin" : "Discover Mavi At"}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
