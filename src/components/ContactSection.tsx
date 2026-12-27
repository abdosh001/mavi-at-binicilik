"use client";

import React from "react";
import { BUSINESS, buildWhatsAppUrl } from "@/lib/business";
import { CONTENT, type Lang } from "@/lib/content";
import { ArrowUpRightIcon, ClockIcon, InstagramIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "./Icons";
import { Reveal } from "./Reveal";

interface ContactSectionProps {
  lang: Lang;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const copy = CONTENT[lang].contact;
  const whatsappHref = buildWhatsAppUrl(copy.whatsappMessage);
  const hours = lang === "tr" ? `${BUSINESS.hours.daysTr}, ${BUSINESS.hours.time}` : `${BUSINESS.hours.daysEn}, ${BUSINESS.hours.time}`;
  const closed = lang === "tr" ? BUSINESS.hours.closedTr : BUSINESS.hours.closedEn;

  const rows = [
    { icon: MapPinIcon, label: copy.addressLabel, value: BUSINESS.address.full, href: BUSINESS.googleMapsUrl, external: true },
    { icon: ClockIcon, label: copy.hoursLabel, value: hours, sub: closed },
    { icon: PhoneIcon, label: copy.phoneLabel, value: BUSINESS.phoneDisplay, href: BUSINESS.phoneHref },
    { icon: InstagramIcon, label: copy.socialLabel, value: BUSINESS.instagramHandle, href: BUSINESS.instagramUrl, external: true },
  ];

  return (
    <section id="contact" className="scroll-mt-28 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
          <Reveal className="relative overflow-hidden rounded-[2rem] bg-navy p-7 text-white sm:p-10 lg:col-span-5">
            <div aria-hidden="true" className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-azure/40 blur-3xl" />
            <div className="relative">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-clay-light">
                <span className="h-px w-6 bg-clay-light" />
                {copy.eyebrow}
              </p>
              <h2 className="mt-5 font-display text-[clamp(2.5rem,5vw,4rem)] leading-[0.98] tracking-[-0.015em]">{copy.title}</h2>
              <p className="mt-4 text-base leading-relaxed text-white/70">{copy.subtitle}</p>

              <dl className="mt-8 divide-y divide-white/10 border-y border-white/10">
                {rows.map(({ icon: Icon, label, value, sub, href, external }) => {
                  const body = (
                    <>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-clay-light">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <dt className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/50">{label}</dt>
                        <dd className="mt-0.5 text-sm font-semibold">{value}</dd>
                        {sub && <dd className="mt-0.5 text-xs text-white/55">{sub}</dd>}
                      </span>
                      {href && <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-white/40 transition group-hover:text-white" />}
                    </>
                  );
                  return href ? (
                    <a
                      key={label}
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group -mx-3 flex items-center gap-4 rounded-2xl px-3 py-4 transition-colors hover:bg-white/[0.06]"
                    >
                      {body}
                    </a>
                  ) : (
                    <div key={label} className="flex items-center gap-4 py-4">{body}</div>
                  );
                })}
              </dl>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-clay px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#b9532f]"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  {copy.whatsappCta}
                </a>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white/10 px-5 py-3.5 text-sm font-bold text-white ring-1 ring-white/15 transition hover:bg-white hover:text-navy"
                >
                  <PhoneIcon className="h-4 w-4 shrink-0" />
                  {copy.callCta}
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="relative min-h-[380px] overflow-hidden rounded-[2rem] bg-sky ring-1 ring-line lg:col-span-7 lg:min-h-0">
            <iframe
              title={copy.mapTitle}
              src={BUSINESS.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
            />
            <a
              href={BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-paper/95 px-5 py-3 text-sm font-bold text-navy shadow-lg backdrop-blur transition hover:bg-navy hover:text-white"
            >
              <MapPinIcon className="h-4 w-4 text-clay" />
              {copy.directionsCta}
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
