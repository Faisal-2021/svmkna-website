"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { PHILOSOPHY } from "@/data/school";
import { Eyebrow, Reveal } from "@/components/MotionPrimitives";

type TabId = "vision" | "mission";

export function AboutPhilosophy() {
  const [activeTab, setActiveTab] = useState<TabId>("vision");
  const current = PHILOSOPHY[activeTab];

  return (
    <section id="about" className="relative bg-background py-20 sm:py-28 lg:py-32">
      <div className="editorial-container">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Narrative & Vision/Mission Tabs */}
          <div className="lg:col-span-6">
            <Eyebrow>About Our School</Eyebrow>
            <Reveal delay={0.05}>
              <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3.15rem)] font-semibold leading-[1.1] text-ink">
                Rooted in Indian values. Built for a{" "}
                <span className="italic text-gradient-gold">changing world.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.1} className="mt-6 space-y-4 text-[0.975rem] leading-[1.78] text-muted-foreground">
              {PHILOSOPHY.welcome.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </Reveal>

            {/* Vision / Mission Switcher */}
            <Reveal delay={0.16} className="mt-10 border-t border-border pt-8">
              <div
                role="tablist"
                aria-label="Vision and Mission"
                className="flex gap-8 border-b border-border"
              >
                {(
                  [
                    { id: "vision", label: "Our Vision" },
                    { id: "mission", label: "Our Mission" },
                  ] as const
                ).map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative pb-3.5 font-display text-xl font-semibold transition-colors ${
                        active ? "text-maroon-deep" : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {tab.label}
                      {active && (
                        <motion.span
                          layoutId="philosophy-underline"
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute inset-x-0 -bottom-px h-0.5 bg-saffron"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="min-h-[15rem] pt-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    role="tabpanel"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="text-[0.95rem] leading-[1.75] text-foreground/90">
                      {current.statement}
                    </p>
                    <ul className="mt-5 space-y-2.5">
                      {current.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
                        >
                          <span className="mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-saffron-soft text-maroon">
                            <Check className="h-2.5 w-2.5 stroke-[3]" aria-hidden="true" />
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>
            </Reveal>
          </div>

          {/* Right Overlapping Editorial Photography Collage */}
          <div className="relative lg:col-span-6 lg:pt-8">
            <Reveal delay={0.12}>
              <figure className="relative overflow-hidden rounded-sm border border-border bg-surface shadow-editorial">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src="/images/opt/about-campus.jpg"
                    alt="Wide view of Gyan Bhawan campus courtyard and volleyball court at SVM Kamla Nagar Agra"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-border bg-card px-4 py-3 text-xs text-muted-foreground sm:px-5">
                  <span className="font-medium text-foreground">
                    <span className="font-devanagari text-maroon">ज्ञान भवन</span> · Main Academic Wing
                  </span>
                  <span className="tabular-nums">D-1, Kamla Nagar, Agra</span>
                </figcaption>
              </figure>
            </Reveal>

            {/* Clean Secondary Editorial Pair — zero overlap over caption */}
            <Reveal
              delay={0.14}
              className="mt-5 grid grid-cols-1 items-stretch gap-5 sm:grid-cols-12"
            >
              <div className="relative h-full overflow-hidden rounded-sm border border-border bg-card shadow-card sm:col-span-7">
                <div className="aspect-[4/3] h-full overflow-hidden">
                  <img
                    src="/images/opt/academics-microscope.jpg"
                    alt="SVM student in embroidered blazer studying specimens under a microscope"
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="flex h-full flex-col justify-between rounded-sm border border-border bg-maroon-deep p-5 text-[#FBF5EC] shadow-card sm:col-span-5">
                <p className="font-devanagari text-lg font-medium text-[#F0C684]">
                  सा विद्या या विमुक्तये
                </p>
                <div className="mt-4 border-t border-white/15 pt-3">
                  <p className="font-display text-xl italic leading-snug text-white">
                    “A happy child is a successful learner.”
                  </p>
                  <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-[#E8D8C3]/75">
                    School Ethos
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
