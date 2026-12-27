"use client";

import React from "react";
import { BUSINESS } from "@/lib/business";
import { CONTENT, type Lang } from "@/lib/content";
import { ArrowUpRightIcon, InstagramIcon } from "./Icons";
import { Reveal } from "./Reveal";

interface InstagramSectionProps { lang: Lang }

export function InstagramSection({ lang }: InstagramSectionProps) {
  const copy = CONTENT[lang].instagram;

  return (
    <section id="instagram" className="bg-paper pb-20 sm:pb-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <a
            href={BUSINESS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col gap-6 overflow-hidden rounded-[2rem] bg-azure p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-10"
          >
            <span aria-hidden="true" className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full bg-azure-light/40 blur-3xl transition-transform duration-700 group-hover:scale-125" />
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-clay/40 blur-3xl" />
            <span className="relative flex items-center gap-5">
              <span className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25 sm:flex">
                <InstagramIcon className="h-7 w-7" />
              </span>
              <span>
                <span className="block text-xs font-bold tracking-[0.12em] text-white/75">{copy.eyebrow}</span>
                <span className="mt-1 block font-display text-4xl leading-none sm:text-5xl">{copy.title}</span>
                <span className="mt-2 block max-w-md text-sm text-white/80">{copy.subtitle}</span>
              </span>
            </span>
            <span className="relative inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-white px-6 py-3.5 text-sm font-bold text-azure transition group-hover:bg-midnight group-hover:text-white sm:self-auto">
              {copy.followButton}
              <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
