"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ShieldCheck } from "lucide-react";
import { FACILITY_CHAPTERS, SAFETY_PILLARS } from "@/data/school";
import { Eyebrow, Reveal } from "@/components/MotionPrimitives";
import { WarmAurora } from "@/components/ui/effects";
import { cn } from "@/lib/utils";

export function CampusFacilities() {
  const [activeId, setActiveId] = useState<string>(FACILITY_CHAPTERS[0].id);
  const current =
    FACILITY_CHAPTERS.find((item) => item.id === activeId) ?? FACILITY_CHAPTERS[0];

  return (
    <section
      id="facilities"
      className="relative overflow-hidden bg-[#1B1614] py-20 text-[#F8F2E8] sm:py-28 lg:py-32"
    >
      {/* Aceternity WarmAurora — whisper-quiet diya-gold & maroon ambient depth */}
      <WarmAurora />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6B87A]/35 to-transparent"
      />

      <div className="editorial-container relative z-10">
        {/* Heading Row */}
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow light>Campus &amp; Facilities</Eyebrow>
            <Reveal delay={0.05}>
              <h2 className="mt-4 font-display text-[clamp(2rem,4.2vw,3.1rem)] font-semibold leading-[1.09] text-white">
                Designed for discovery, discipline, and{" "}
                <span className="italic text-gradient-gold-light">creative growth.</span>
              </h2>
            </Reveal>
          </div>
          <p className="text-[0.95rem] leading-[1.75] text-[#E6D7C3]/78 lg:col-span-5">
            Spread across 8,541 sq. mtr. in Kamla Nagar, Agra, the campus unites modern science
            and computer labs, a tranquil library, indoor and outdoor sports arenas, music rooms,
            and GPS-monitored student transport.
          </p>
        </div>

        {/* Chapter Switcher + Stage */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Chapter Selector — 2x3 grid on mobile, 3x2 grid on tablet, vertical ledger on laptop/desktop */}
          <div
            role="tablist"
            aria-label="Campus facilities chapters"
            className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:col-span-4 lg:flex lg:flex-col lg:gap-0 lg:divide-y lg:divide-white/10 lg:border-y lg:border-white/10"
          >
            {FACILITY_CHAPTERS.map((chapter) => {
              const active = chapter.id === activeId;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveId(chapter.id)}
                  className={cn(
                    "group relative flex items-center justify-between gap-2 px-3 py-3 text-left transition-colors lg:w-full lg:px-3 lg:py-5",
                    active
                      ? "rounded-sm border border-[#E6B87A]/45 bg-white/10 text-white lg:rounded-none lg:border-0 lg:bg-transparent"
                      : "rounded-sm border border-white/10 bg-white/[0.03] text-[#E0D2BE]/70 hover:text-white lg:rounded-none lg:border-0 lg:bg-transparent",
                  )}
                >
                  <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                    <span
                      className={cn(
                        "shrink-0 font-display text-xs font-semibold tracking-wider tabular-nums transition-colors sm:text-sm",
                        active ? "text-[#F0C684]" : "text-[#E0D2BE]/45 group-hover:text-[#F0C684]/80",
                      )}
                    >
                      {chapter.num}
                    </span>
                    <span className="truncate font-display text-base font-medium sm:text-lg lg:text-xl xl:text-2xl">
                      {chapter.label}
                    </span>
                  </div>
                  {active && (
                    <motion.span
                      layoutId="facility-indicator"
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="hidden h-px w-8 shrink-0 bg-[#E6B87A] lg:block xl:w-10"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Editorial Media & Details Panel */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden rounded-sm border border-white/12 bg-[#231D1A]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={current.image}
                    alt={current.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-8 lg:p-9">
                  <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E6B87A]">
                    <span className="tabular-nums">Chapter {current.num}</span>
                    <span className="h-px w-6 bg-[#E6B87A]/50" aria-hidden="true" />
                    <span>{current.label}</span>
                  </div>
                  <h3 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
                    {current.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-[1.75] text-[#E8DAC8]/82">
                    {current.description}
                  </p>
                  <ul className="mt-6 grid gap-x-6 gap-y-3 border-t border-white/10 pt-6 sm:grid-cols-2">
                    {current.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#F4ECE0]/90"
                      >
                        <Check
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-[#E6B87A]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Dedicated Safety & Security Band */}
        <Reveal
          delay={0.1}
          className="mt-16 rounded-sm border border-[#E6B87A]/20 bg-[#251A17] p-6 sm:p-8 lg:p-10"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-md">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F0C684]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Safety &amp; Security</span>
              </div>
              <h3 className="mt-2 font-display text-3xl font-semibold text-white">
                A secure environment where every child is cared for.
              </h3>
            </div>
            <ul className="grid flex-1 gap-x-6 gap-y-3 sm:grid-cols-2 lg:max-w-2xl">
              {SAFETY_PILLARS.map((pillar) => (
                <li
                  key={pillar}
                  className="flex items-center gap-2.5 border-b border-white/8 pb-2.5 text-xs font-medium tracking-wide text-[#EFE3D2]/88 sm:text-[13px]"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E6B87A]" aria-hidden="true" />
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
