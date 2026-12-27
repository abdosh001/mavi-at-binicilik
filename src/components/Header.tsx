"use client";

import React, { useEffect, useRef, useState } from "react";
import { assetPath, BUSINESS, buildWhatsAppUrl } from "@/lib/business";
import { CONTENT, type Lang } from "@/lib/content";
import { CloseIcon, InstagramIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

interface HeaderProps {
  lang: Lang;
  onToggleLang: (next: Lang) => void;
}

export function Header({ lang, onToggleLang }: HeaderProps) {
  const copy = CONTENT[lang];
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (menuOpen) closeButtonRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key === "Tab") {
        const focusable = menuPanelRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const navItems = [
    { href: "#about", label: copy.nav.about },
    { href: "#experiences", label: copy.nav.lessons },
    { href: "#gallery", label: copy.nav.gallery },
    { href: "#contact", label: copy.nav.contact },
  ];

  const whatsappHref = buildWhatsAppUrl(copy.hero.whatsappMessage);
  const light = !scrolled; // transparent header over the dark hero

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between gap-2 rounded-full py-2 pr-2 pl-4 transition-all duration-500 sm:pl-5 ${
            scrolled
              ? "border border-white/60 bg-paper/80 shadow-[0_10px_40px_-18px_rgba(11,23,41,0.35)] backdrop-blur-xl"
              : "border border-white/15 bg-white/[0.06] backdrop-blur-md"
          }`}
        >
          {/* Brand */}
          <a href="#top" className="group flex shrink-0 items-center gap-2.5" aria-label="Mavi At Binicilik">
            <img
              src={assetPath(light ? "/images/logo-mark-cream.webp" : "/images/logo-mark-navy.webp")}
              alt="Mavi At Binicilik Merkezi logosu"
              width={64}
              height={32}
              className="h-7 w-auto shrink-0 object-contain transition-transform duration-300 group-hover:-translate-x-0.5 sm:h-8"
            />
            <span className="flex flex-col leading-none">
              <span className={`font-display text-[1.35rem] leading-none tracking-wide transition-colors sm:text-2xl ${light ? "text-white" : "text-navy"}`}>
                Mavi At
              </span>
              <span className={`mt-0.5 text-[8.5px] font-semibold uppercase tracking-[0.24em] transition-colors sm:text-[9px] ${light ? "text-white/60" : "text-stone"}`}>
                Binicilik Merkezi
              </span>
            </span>
          </a>

          {/* Desktop navigation */}
          <nav aria-label={lang === "tr" ? "Ana menü" : "Primary navigation"} className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
                  light ? "text-white/80 hover:bg-white/10 hover:text-white" : "text-navy/75 hover:bg-navy/5 hover:text-navy"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Utilities */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <div
              role="group"
              aria-label={lang === "tr" ? "Dil seçimi" : "Language switch"}
              className={`relative inline-flex items-center rounded-full p-0.5 text-[11px] font-bold ${light ? "bg-white/10" : "bg-navy/[0.06]"}`}
            >
              <span
                aria-hidden="true"
                className={`absolute top-0.5 bottom-0.5 w-[calc(50%-2px)] rounded-full shadow-sm transition-all duration-300 ${
                  light ? "bg-white" : "bg-navy"
                } ${lang === "tr" ? "left-0.5" : "left-1/2"}`}
              />
              {(["tr", "en"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onToggleLang(code)}
                  aria-pressed={lang === code}
                  className={`relative z-10 w-8 rounded-full py-1.5 uppercase transition-colors ${
                    lang === code ? (light ? "text-navy" : "text-white") : light ? "text-white/70" : "text-navy/60"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${BUSINESS.instagramHandle}`}
              className={`hidden h-9 w-9 items-center justify-center rounded-full transition-colors sm:inline-flex ${
                light ? "text-white hover:bg-white/10" : "text-navy hover:bg-navy/5"
              }`}
            >
              <InstagramIcon className="h-4 w-4" />
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-clay px-5 py-2.5 text-[13px] font-bold text-white shadow-[0_8px_24px_-10px_rgba(207,99,62,0.8)] transition hover:-translate-y-px hover:bg-[#b9532f] sm:inline-flex"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {copy.nav.bookNow}
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={copy.nav.openMenu}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full lg:hidden ${
                light ? "bg-white text-navy" : "bg-navy text-white"
              }`}
            >
              <MenuIcon className="h-[18px] w-[18px]" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          ref={menuPanelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-menu-title"
          className="menu-enter fixed inset-0 z-50 flex flex-col overflow-y-auto bg-midnight text-white lg:hidden"
        >
          <div aria-hidden="true" className="pointer-events-none absolute -top-40 -right-32 h-96 w-96 rounded-full bg-azure/30 blur-3xl" />
          <div className="relative flex items-center justify-between px-6 pt-6">
            <div className="flex items-center gap-2.5">
              <img src={assetPath("/images/logo-mark-cream.webp")} alt="" width={64} height={32} className="h-8 w-auto object-contain" />
              <span id="mobile-menu-title" className="font-display text-2xl">Mavi At</span>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => {
                setMenuOpen(false);
                menuButtonRef.current?.focus();
              }}
              aria-label={copy.nav.closeMenu}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label={lang === "tr" ? "Mobil menü" : "Mobile navigation"} className="relative flex flex-1 flex-col justify-center gap-1 px-6 py-10">
            {navItems.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                style={{ animationDelay: `${80 + index * 60}ms` }}
                className="menu-item-enter group flex items-baseline gap-4 border-b border-white/10 py-4"
              >
                <span className="text-xs font-semibold text-clay-light">0{index + 1}</span>
                <span className="font-display text-[2.6rem] leading-none transition-transform group-hover:translate-x-1">{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="relative space-y-3 px-6 pb-8">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2.5 rounded-full bg-clay px-6 py-4 text-sm font-bold text-white"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {copy.hero.primaryCta}
            </a>
            <div className="grid grid-cols-2 gap-3">
              <a href={BUSINESS.phoneHref} className="flex items-center justify-center gap-2 rounded-full bg-white/10 px-4 py-3.5 text-xs font-semibold">
                <PhoneIcon className="h-4 w-4 text-clay-light" />
                {BUSINESS.phoneDisplay}
              </a>
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-white/10 px-4 py-3.5 text-xs font-semibold"
              >
                <InstagramIcon className="h-4 w-4 text-clay-light" />
                Instagram
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
