"use client";

import React, { useState } from "react";
import { BUSINESS, buildWhatsAppUrl } from "@/lib/business";
import { CONTENT, PHOTO_SLOTS, type Lang, type PhotoSlotSpec } from "@/lib/content";
import { ArrowRightIcon, CheckIcon, PhoneIcon, WhatsAppIcon } from "./Icons";
import { PhotoFrame } from "./PhotoFrame";
import { Reveal } from "./Reveal";

interface ServicesSectionProps { lang: Lang }

interface OfferingBlock {
  key: "lessons" | "hotel" | "dining" | "events";
  slot: PhotoSlotSpec;
  eyebrow: string;
  title: string;
  description: string;
  details: string[];
  ctaLabel: string;
  whatsappMessage: string;
}

export function ServicesSection({ lang }: ServicesSectionProps) {
  const copy = CONTENT[lang];
  const [activeIndex, setActiveIndex] = useState(0);
  const offerings: OfferingBlock[] = [
    { key: "lessons", slot: PHOTO_SLOTS.lessons, ...copy.lessons },
    { key: "hotel", slot: PHOTO_SLOTS.hotel, ...copy.hotel },
    { key: "dining", slot: PHOTO_SLOTS.dining, ...copy.dining },
    { key: "events", slot: PHOTO_SLOTS.events, ...copy.events },
  ];
  const labels = lang === "tr"
    ? ["Binicilik", "Konaklama", "Kahvaltı & restoran", "Etkinlikler"]
    : ["Riding", "Stay", "Dining", "Gatherings"];
  const item = offerings[activeIndex];

  return (
    <section id="experiences" className="relative scroll-mt-24 overflow-hidden bg-midnight py-20 text-white sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -top-48 left-1/2 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-azure/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-clay-light">
              <span className="h-px w-6 bg-clay-light" />
              {copy.servicesIntro.eyebrow}
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.5rem,5.4vw,4.6rem)] leading-[0.98] tracking-[-0.015em]">
              {copy.servicesIntro.title}
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-white/65">{copy.servicesIntro.subtitle}</p>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-12 lg:gap-8">
          {/* Selector */}
          <div
            role="tablist"
            aria-label={copy.servicesIntro.eyebrow}
            className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:col-span-4 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0"
          >
            {offerings.map((offering, index) => {
              const active = activeIndex === index;
              return (
                <button
                  key={offering.key}
                  type="button"
                  role="tab"
                  id={`exp-tab-${offering.key}`}
                  aria-selected={active}
                  aria-controls="exp-panel"
                  onClick={() => setActiveIndex(index)}
                  className={`group relative flex shrink-0 items-center gap-3 rounded-full px-5 py-3 text-left transition-all lg:rounded-none lg:border-b lg:border-white/10 lg:px-0 lg:py-6 ${
                    active ? "bg-white text-navy lg:bg-transparent lg:text-white" : "bg-white/[0.07] text-white/70 hover:text-white lg:bg-transparent"
                  }`}
                >
                  <span className={`text-xs font-bold tabular-nums transition-colors ${active ? "text-clay lg:text-clay-light" : "text-white/40"}`}>
                    0{index + 1}
                  </span>
                  <span className={`text-sm font-bold whitespace-nowrap lg:font-display lg:text-[2.1rem] lg:leading-none lg:font-normal lg:transition-transform ${active ? "lg:translate-x-2" : "lg:text-white/45 lg:group-hover:text-white/80"}`}>
                    {labels[index]}
                  </span>
                  <ArrowRightIcon className={`ml-auto hidden h-5 w-5 transition-all lg:block ${active ? "text-clay-light opacity-100" : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"}`} />
                  {active && <span aria-hidden="true" className="absolute bottom-[-1px] left-0 hidden h-px w-full bg-clay-light lg:block" />}
                </button>
              );
            })}

            <a
              href={BUSINESS.phoneHref}
              className="mt-8 hidden items-center gap-3 rounded-2xl bg-white/[0.06] p-4 text-sm font-semibold text-white/80 ring-1 ring-white/10 transition hover:bg-white/10 hover:text-white lg:flex"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10"><PhoneIcon className="h-4 w-4 text-clay-light" /></span>
              {BUSINESS.phoneDisplay}
            </a>
          </div>

          {/* Panel */}
          <div
            key={item.key}
            id="exp-panel"
            role="tabpanel"
            aria-labelledby={`exp-tab-${item.key}`}
            className="panel-enter relative overflow-hidden rounded-[2rem] bg-navy lg:col-span-8"
          >
            <PhotoFrame
              slot={{ ...item.slot, aspect: "aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[580px]" }}
              lang={lang}
              rounded="rounded-none"
              zoom={false}
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden bg-gradient-to-t from-midnight/85 via-midnight/20 to-transparent lg:block" />

            <div className="relative p-6 sm:p-8 lg:absolute lg:right-6 lg:bottom-6 lg:left-6 lg:max-w-xl lg:rounded-3xl lg:border lg:border-white/15 lg:bg-midnight/55 lg:p-8 lg:backdrop-blur-xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-clay-light">{item.eyebrow}</p>
              <h3 className="mt-3 font-display text-4xl leading-none sm:text-5xl">{item.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">{item.description}</p>
              <ul className="mt-5 space-y-2">
                {item.details.slice(0, 2).map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5 text-sm text-white/85">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-azure/30 text-azure-light"><CheckIcon className="h-3 w-3" /></span>
                    {detail}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(item.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-navy transition hover:bg-clay hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  {item.ctaLabel}
                </a>
                <a href={BUSINESS.phoneHref} className="inline-flex items-center gap-2 rounded-full px-3 py-3 text-sm font-semibold text-white/80 hover:text-white lg:hidden">
                  <PhoneIcon className="h-4 w-4 text-clay-light" />
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
