"use client";

import React from "react";
import { assetPath, BUSINESS } from "@/lib/business";
import { CONTENT, type Lang } from "@/lib/content";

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
      <div className="mx-auto max-w-7xl px-5 pt-14 sm:px-8 sm:pt-16">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <a href="#top" className="inline-flex items-center gap-3">
              <img src={assetPath("/images/logo-mark-cream.webp")} alt="Mavi At Binicilik Merkezi logosu" width={80} height={40} className="h-9 w-auto object-contain" />
              <span className="flex flex-col leading-none">
                <span className="font-display text-2xl">Mavi At</span>
                <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.24em] text-white/50">Binicilik Merkezi</span>
              </span>
            </a>
            <span aria-hidden="true" className="hidden h-6 w-px bg-white/15 sm:block" />
            <p className="max-w-xs text-sm text-white/55">{copy.footer.tagline}</p>
          </div>

          <nav aria-label={copy.footer.navigationTitle} className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-white/70">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition-colors hover:text-white">
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 py-6 text-xs text-white/45 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {BUSINESS.name}. {copy.footer.rights}</p>
          <a href={BUSINESS.instagramUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
            {BUSINESS.instagramHandle}
          </a>
        </div>
      </div>

      <p aria-hidden="true" className="pointer-events-none -mb-[0.22em] text-center font-display text-[22vw] leading-none tracking-[-0.03em] whitespace-nowrap text-white/[0.045] select-none">
        Mavi At
      </p>
    </footer>
  );
}
