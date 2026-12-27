"use client";

import React, { useEffect, useState } from "react";
import { buildWhatsAppUrl } from "@/lib/business";
import { CONTENT, type Lang } from "@/lib/content";
import { WhatsAppIcon } from "./Icons";

interface StickyWhatsAppProps {
  lang: Lang;
}

export function StickyWhatsApp({ lang }: StickyWhatsAppProps) {
  const copy = CONTENT[lang].stickyWhatsapp;
  const href = buildWhatsAppUrl(copy.message);
  const [visible, setVisible] = useState(false);

  // Appear once the visitor scrolls past the hero (which has its own booking button).
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={copy.ariaLabel}
      tabIndex={visible ? 0 : -1}
      className={`fixed right-4 bottom-5 z-30 inline-flex items-center gap-2.5 rounded-full bg-clay py-3 pr-5 pl-3 text-sm font-bold text-white shadow-[0_16px_40px_-12px_rgba(207,99,62,0.75)] ring-4 ring-white/40 transition-all duration-500 hover:-translate-y-0.5 hover:bg-[#b9532f] sm:right-6 sm:bottom-6 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
        <WhatsAppIcon className="h-4 w-4" />
      </span>
      {copy.label}
    </a>
  );
}
