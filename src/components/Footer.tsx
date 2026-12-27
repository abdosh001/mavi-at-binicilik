"use client";

import React from "react";
import { assetPath, BUSINESS } from "@/lib/business";
import { CONTENT, type Lang } from "@/lib/content";
import { ArrowUpRightIcon, InstagramIcon, PhoneIcon } from "./Icons";

interface FooterProps {
  lang: Lang;
}

export function Footer({ lang }: FooterProps) {
  const copy = CONTENT[lang];

  const navLinks = [
    { href: "#about", label: copy.nav.about },
    { href: "#experiences", label: copy.nav.lessons },
    { href: "#gallery", label: copy.nav.gallery },
    { href: "#contact", label: copy.nav.contact },
  ];

  return (
    <footer className="relative overflow-hidden bg-midnight text-white">
      <div className="mx-auto max-w-7xl px-5 pt-16 sm:px-8 sm:pt-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3">
              <img src={assetPath("/images/logo-mark-cream.webp")} alt="Mavi At Binicilik Merkezi logosu" width={80} height={40} className="h-10 w-auto object-contain" />
              <span className="flex flex-col leading-none">
                <span className="font-display text-3xl">Mavi At</span>
                <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.24em] text-white/50">Binicilik Merkezi</span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">{copy.footer.tagline}</p>
            <div className="mt-6 flex items-center gap-2">
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${BUSINESS.instagramHandle}`}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/[0.07] transition-colors hover:bg-white hover:text-navy"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS.phoneHref}
                aria-label={BUSINESS.phoneDisplay}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/[0.07] transition-colors hover:bg-white hover:text-navy"
              >
                <PhoneIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.22em] text-clay-light">{copy.footer.navigationTitle}</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-white">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.22em] text-clay-light">{copy.footer.visitTitle}</h3>
            <div className="mt-5 space-y-3 text-sm text-white/70">
              <p>
                <a href={BUSINESS.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 transition-colors hover:text-white">
                  {BUSINESS.address.full}
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </a>
              </p>
              <p>
                {lang === "tr" ? `${BUSINESS.hours.daysTr}, ${BUSINESS.hours.time}` : `${BUSINESS.hours.daysEn}, ${BUSINESS.hours.time}`}
                <span className="block text-xs text-white/45">{lang === "tr" ? BUSINESS.hours.closedTr : BUSINESS.hours.closedEn}</span>
              </p>
              <p>
                <a href={BUSINESS.phoneHref} className="font-semibold text-white transition-colors hover:text-clay-light">{BUSINESS.phoneDisplay}</a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/10 py-6 text-xs text-white/45 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {BUSINESS.name}. {copy.footer.rights}</p>
          <a href={BUSINESS.instagramUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
            {BUSINESS.instagramHandle}
          </a>
        </div>
      </div>

      <p aria-hidden="true" className="pointer-events-none -mb-[0.22em] text-center font-display text-[24vw] leading-none tracking-[-0.03em] whitespace-nowrap text-white/[0.05] select-none">
        Mavi At
      </p>
    </footer>
  );
}
