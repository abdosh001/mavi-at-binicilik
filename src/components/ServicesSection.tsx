"use client";

import React from "react";
import { BUSINESS, buildWhatsAppUrl } from "@/lib/business";
import { CONTENT, PHOTO_SLOTS, type Lang, type PhotoSlotSpec } from "@/lib/content";
import { PhoneIcon, WhatsAppIcon } from "./Icons";
import { PhotoFrame } from "./PhotoFrame";
import { Reveal } from "./Reveal";

interface ServicesSectionProps {
  lang: Lang;
}

interface OfferingBlock {
  id: string;
  slot: PhotoSlotSpec;
  eyebrow: string;
  title: string;
  description: string;
  details: string[];
  ctaLabel: string;
  whatsappMessage: string;
  reverse?: boolean;
  darkBand?: boolean;
}

export function ServicesSection({ lang }: ServicesSectionProps) {
  const copy = CONTENT[lang];

  const offerings: OfferingBlock[] = [
    {
      id: "lessons",
      slot: PHOTO_SLOTS.lessons,
      ...copy.lessons,
      reverse: false,
      darkBand: false,
    },
    {
      id: "hotel",
      slot: PHOTO_SLOTS.hotel,
      ...copy.hotel,
      reverse: true,
      darkBand: true,
    },
    {
      id: "dining",
      slot: PHOTO_SLOTS.dining,
      ...copy.dining,
      reverse: false,
      darkBand: false,
    },
    {
      id: "events",
      slot: PHOTO_SLOTS.events,
      ...copy.events,
      reverse: true,
      darkBand: false,
    },
  ];

  return (
    <div>
      {/* Section Header */}
      <div className="bg-cream pt-20 pb-8 sm:pt-28 sm:pb-12">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-saddle">
              {copy.servicesIntro.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-[1.15] font-medium text-navy sm:text-5xl">
              {copy.servicesIntro.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {copy.servicesIntro.subtitle}
            </p>
          </Reveal>
        </div>
      </div>

      {/* Individual Service Bands */}
      {offerings.map((item) => {
        const isDark = Boolean(item.darkBand);
        const whatsappHref = buildWhatsAppUrl(item.whatsappMessage);

        return (
          <section
            key={item.id}
            id={item.id}
            className={`scroll-mt-24 py-16 sm:py-24 ${
              isDark
                ? "bg-navy text-cream"
                : "border-t border-cream-border/60 bg-cream text-ink"
            }`}
          >
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                {/* Image Column */}
                <Reveal
                  className={`lg:col-span-6 ${
                    item.reverse ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <PhotoFrame
                    slot={item.slot}
                    lang={lang}
                    variant={isDark ? "dark" : "light"}
                  />
                </Reveal>

                {/* Text Column */}
                <Reveal
                  delayMs={100}
                  className={`lg:col-span-6 ${
                    item.reverse ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <p
                    className={`text-xs font-medium uppercase tracking-[0.24em] ${
                      isDark ? "text-saddle-light" : "text-saddle"
                    }`}
                  >
                    {item.eyebrow}
                  </p>
                  <h3
                    className={`mt-4 font-serif text-3xl leading-[1.15] font-medium sm:text-4xl lg:text-[42px] ${
                      isDark ? "text-cream" : "text-navy"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-5 text-base leading-relaxed sm:text-[17px] ${
                      isDark ? "text-cream/80" : "text-muted"
                    }`}
                  >
                    {item.description}
                  </p>

                  <ul
                    className={`mt-6 space-y-2.5 border-l pl-4 text-sm ${
                      isDark
                        ? "border-saddle-light/50 text-cream/80"
                        : "border-saddle/40 text-navy/85"
                    }`}
                  >
                    {item.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap items-center gap-3.5">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saddle ${
                        isDark
                          ? "bg-saddle text-cream hover:bg-saddle-light"
                          : "bg-navy text-cream hover:bg-navy-light"
                      }`}
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>{item.ctaLabel}</span>
                    </a>

                    <a
                      href={BUSINESS.phoneHref}
                      className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saddle ${
                        isDark
                          ? "border-cream/25 text-cream hover:border-saddle-light hover:text-saddle-light"
                          : "border-navy/20 text-navy hover:border-saddle hover:text-saddle"
                      }`}
                    >
                      <PhoneIcon className="h-4 w-4" />
                      <span>{BUSINESS.phoneDisplay}</span>
                    </a>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
