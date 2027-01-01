"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Award, Crown, Download, Medal, Sparkles, Trophy } from "lucide-react";
import { TOP_PERFORMERS } from "@/data/school";
import { Eyebrow, Reveal, StatCounter } from "@/components/MotionPrimitives";
import { BorderBeam, SpotlightCard } from "@/components/ui/effects";
import { cn } from "@/lib/utils";

export function TopPerformers() {
  const [activeId, setActiveId] = useState<"xii" | "x">("xii");
  const current = TOP_PERFORMERS.find((g) => g.id === activeId) ?? TOP_PERFORMERS[0];
  const podium = current.students.slice(0, 3);
  const honorRoll = current.students.slice(3);

  const [first, second, third] = podium;

  return (
    <section
      id="toppers"
      className="relative border-y border-border bg-surface py-20 sm:py-28 lg:py-32"
    >
      <div className="editorial-container">
        {/* Header Row + Interactive Class Switcher */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Eyebrow>Our Shining Stars</Eyebrow>
            <Reveal delay={0.05}>
              <h2 className="mt-4 font-display text-[clamp(2rem,4.2vw,3.15rem)] font-semibold leading-[1.09] text-ink">
                CBSE Board{" "}
                <span className="italic text-gradient-gold">top performers</span>
              </h2>
            </Reveal>
            <p className="mt-3 text-[0.95rem] leading-[1.75] text-muted-foreground">
              Celebrating the dedication and academic distinction of our Class X and Class XII
              board achievers — published in the official 2026–27 School Prospectus.
            </p>
          </div>

          {/* Interactive Class XII / Class X Switcher */}
          <div
            role="tablist"
            aria-label="Select CBSE Board class"
            className="inline-flex w-full self-start rounded-full border border-border-strong bg-card p-1.5 shadow-soft sm:w-auto lg:self-end"
          >
            {TOP_PERFORMERS.map((group) => {
              const active = group.id === activeId;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveId(group.id)}
                  className={cn(
                    "relative flex-1 whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors sm:flex-initial sm:px-6",
                    active ? "text-white" : "text-muted-foreground hover:text-maroon",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="topper-tab-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-maroon shadow-soft"
                    />
                  )}
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                    {group.tabLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Board Result Summary Strip */}
        <div className="mt-10 grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-3">
          <div className="flex items-center justify-between gap-4 bg-card px-5 py-4 sm:px-6">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Highest in {current.tabLabel}
              </p>
              <p className="mt-1 font-display text-3xl font-semibold text-maroon-deep tabular-nums">
                {current.highest}
              </p>
            </div>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-saffron-soft text-saffron">
              <Crown className="h-5 w-5" aria-hidden="true" />
            </span>
          </div>

          <div className="flex items-center justify-between gap-4 bg-card px-5 py-4 sm:px-6">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                {current.tabLabel} · 90%+ Scorers
              </p>
              <p className="mt-1 font-display text-3xl font-semibold text-maroon-deep tabular-nums">
                {current.ninetyPlusCount}
                <span className="ml-1.5 font-sans text-xs font-medium text-muted-foreground">
                  students
                </span>
              </p>
            </div>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-maroon-soft text-maroon">
              <Medal className="h-5 w-5" aria-hidden="true" />
            </span>
          </div>

          <div className="flex items-center justify-between gap-4 bg-card px-5 py-4 sm:px-6">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Combined 90%+ Club (X &amp; XII)
              </p>
              <p className="mt-1 font-display text-3xl font-semibold text-maroon-deep tabular-nums">
                <StatCounter value={54} grouping={false} />
                <span className="ml-1.5 font-sans text-xs font-medium text-muted-foreground">
                  achievers
                </span>
              </p>
            </div>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-saffron-soft text-maroon">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </span>
          </div>
        </div>

        {/* Animated Topper Board Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            role="tabpanel"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12"
          >
            {/* Olympic-Style Top 3 Podium (1-2-3 on mobile, elevated center #1 on lg+) */}
            <div className="grid items-stretch gap-5 lg:grid-cols-3 lg:gap-6">
              {/* Rank #2 — Silver */}
              <div className="order-2 lg:order-1 lg:pt-8">
                <SpotlightCard
                  spotlightColor="rgba(148, 163, 184, 0.16)"
                  className="h-full rounded-sm border border-border-strong/80 bg-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial"
                >
                  <article className="flex h-full flex-col items-center p-6 text-center sm:p-8">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-slate-100 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-700">
                      <Medal className="h-3 w-3" aria-hidden="true" />
                      Rank 02 · Second Topper
                    </span>

                    <div className="mt-6 rounded-full bg-gradient-to-br from-slate-200 via-slate-400 to-slate-200 p-[3px] shadow-md">
                      <div className="h-24 w-24 overflow-hidden rounded-full border-2 border-card bg-white sm:h-28 sm:w-28">
                        <img
                          src={second.image}
                          alt={`${second.name}, ${current.boardLabel} — ${second.percentage}`}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                    </div>

                    <p className="mt-5 font-display text-4xl font-semibold text-ink tabular-nums sm:text-[2.6rem]">
                      {second.percentage}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-maroon-deep">
                      {second.name}
                    </h3>
                    <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                      {current.boardLabel}
                    </p>
                  </article>
                </SpotlightCard>
              </div>

              {/* Rank #1 — Champion Maroon Card with Gold BorderBeam */}
              <div className="order-1 lg:order-2">
                <div className="relative h-full overflow-hidden rounded-sm border border-[#E6B87A]/45 bg-gradient-to-b from-maroon-deep via-[#3F110E] to-[#2B0C0A] text-[#FBF5EC] shadow-editorial transition-transform duration-300 hover:-translate-y-1">
                  <BorderBeam duration={9} color="#F0C684" />
                  <article className="relative z-[1] flex h-full flex-col items-center p-7 text-center sm:p-9 lg:p-10">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6B87A] px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#28130F] shadow-sm">
                      <Crown className="h-3.5 w-3.5" aria-hidden="true" />
                      Rank 01 · School Topper
                    </span>

                    <div className="mt-6 rounded-full bg-gradient-to-br from-[#F7E0AD] via-[#C87B1B] to-[#E6B87A] p-[4px] shadow-xl">
                      <div className="h-28 w-28 overflow-hidden rounded-full border-[3px] border-maroon-deep bg-white sm:h-32 sm:w-32">
                        <img
                          src={first.image}
                          alt={`${first.name}, ${current.boardLabel} School Topper — ${first.percentage}`}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                    </div>

                    <p className="mt-6 font-display text-5xl font-semibold leading-none text-[#F4CD8A] tabular-nums sm:text-[3.4rem]">
                      {first.percentage}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                      {first.name}
                    </h3>
                    <p className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#E8D4BA]/80">
                      {current.boardLabel}
                    </p>

                    <div className="mt-6 w-full max-w-[14rem] border-t border-white/15 pt-4 text-[11px] uppercase tracking-[0.16em] text-[#F1C98B]">
                      Highest Aggregate Score
                    </div>
                  </article>
                </div>
              </div>

              {/* Rank #3 — Bronze */}
              <div className="order-3 lg:pt-8">
                <SpotlightCard
                  spotlightColor="rgba(180, 110, 52, 0.16)"
                  className="h-full rounded-sm border border-border-strong/80 bg-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial"
                >
                  <article className="flex h-full flex-col items-center p-6 text-center sm:p-8">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A373]/60 bg-[#FAF0E4] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#8A4D1A]">
                      <Award className="h-3 w-3" aria-hidden="true" />
                      Rank 03 · Third Topper
                    </span>

                    <div className="mt-6 rounded-full bg-gradient-to-br from-[#E2B487] via-[#A9642A] to-[#D4A373] p-[3px] shadow-md">
                      <div className="h-24 w-24 overflow-hidden rounded-full border-2 border-card bg-white sm:h-28 sm:w-28">
                        <img
                          src={third.image}
                          alt={`${third.name}, ${current.boardLabel} — ${third.percentage}`}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                    </div>

                    <p className="mt-5 font-display text-4xl font-semibold text-ink tabular-nums sm:text-[2.6rem]">
                      {third.percentage}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-maroon-deep">
                      {third.name}
                    </h3>
                    <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                      {current.boardLabel}
                    </p>
                  </article>
                </SpotlightCard>
              </div>
            </div>

            {/* Distinction Honor Roll — Ranks 4 to 9 */}
            <div className="mt-10">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-maroon">
                  Distinction Honor Roll · {current.tabLabel}
                </p>
                <p className="text-xs text-muted-foreground">{current.summary}</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {honorRoll.map((student) => (
                  <SpotlightCard
                    key={`${current.id}-${student.rank}-${student.name}`}
                    spotlightColor="rgba(200, 123, 27, 0.12)"
                    className="rounded-sm border border-border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-saffron/45 hover:shadow-card"
                  >
                    <div className="flex items-center gap-4 p-4 sm:p-5">
                      <div className="relative shrink-0">
                        <div className="h-14 w-14 overflow-hidden rounded-full border-2 border-saffron/45 bg-white sm:h-16 sm:w-16">
                          <img
                            src={student.image}
                            alt={`${student.name} — ${student.percentage}`}
                            loading="lazy"
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                        <span className="absolute -right-1 -bottom-1 grid h-6 w-6 place-items-center rounded-full border border-card bg-maroon-deep text-[10px] font-bold text-[#F1C98B] tabular-nums">
                          {student.rank}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <h4 className="truncate font-display text-lg font-semibold text-ink sm:text-xl">
                            {student.name}
                          </h4>
                          <span className="shrink-0 font-display text-xl font-semibold text-maroon tabular-nums">
                            {student.percentage}
                          </span>
                        </div>
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-deep">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-maroon to-saffron"
                            style={{ width: `${student.numeric}%` }}
                          />
                        </div>
                        <p className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                          CBSE Board · Distinction
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </div>

            {/* Prospectus Attribution & Full Roll Download CTA */}
            <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-border-strong/70 pt-6 sm:flex-row sm:items-center">
              <p className="text-xs leading-relaxed text-muted-foreground">
                Showing top 9 achievers per class from the{" "}
                <strong className="font-semibold text-foreground">
                  2026–27 Official School Prospectus
                </strong>{" "}
                (54 students scored 90%+ across Classes X &amp; XII).
              </p>
              <a
                href="/downloads/school-prospectus.pdf"
                download="SVM-Agra-School-Prospectus.pdf"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-maroon/35 bg-card px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-maroon transition-colors hover:bg-maroon hover:text-white"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                View All in Prospectus
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
