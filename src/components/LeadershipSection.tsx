"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Quote } from "lucide-react";
import { LEADERS, LEADERSHIP_MESSAGES } from "@/data/school";
import { Eyebrow, Reveal } from "@/components/MotionPrimitives";
import { SpotlightCard } from "@/components/ui/effects";
import { cn } from "@/lib/utils";

export function LeadershipSection() {
  const [activeId, setActiveId] = useState<string>(LEADERSHIP_MESSAGES[0].id);
  const current =
    LEADERSHIP_MESSAGES.find((m) => m.id === activeId) ?? LEADERSHIP_MESSAGES[0];

  return (
    <section id="leadership" className="bg-background py-20 sm:py-28 lg:py-32">
      <div className="editorial-container">
        {/* Heading */}
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>School Management</Eyebrow>
            <Reveal delay={0.05}>
              <h2 className="mt-4 font-display text-[clamp(2rem,4.2vw,3.15rem)] font-semibold leading-[1.09] text-ink">
                Our visionary{" "}
                <span className="italic text-gradient-gold">leadership</span>
              </h2>
            </Reveal>
          </div>
          <p className="text-[0.95rem] leading-[1.75] text-muted-foreground lg:col-span-5">
            Guided by dedicated trustees and academic stewards committed to Indian culture,
            institutional integrity, and forward-looking education in Agra.
          </p>
        </div>

        {/* 4 Leadership Portrait Cards */}
        <div className="mt-12 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4 xl:gap-6">
          {LEADERS.map((leader, idx) => (
            <Reveal key={leader.name} delay={idx * 0.07} className="h-full">
              <SpotlightCard
                spotlightColor="rgba(200, 123, 27, 0.14)"
                className="h-full rounded-sm border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-border-strong hover:shadow-editorial"
              >
                <figure className="group flex h-full flex-col">
                  <div className="aspect-[4/5] w-full overflow-hidden bg-surface">
                    <img
                      src={leader.image}
                      alt={`${leader.name}, ${leader.role} at Saraswati Vidya Mandir Kamla Nagar Agra`}
                      loading="lazy"
                      className={cn(
                        "h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]",
                        leader.objectPosition,
                      )}
                    />
                  </div>
                  <figcaption className="relative flex flex-1 flex-col justify-center border-t border-border bg-card px-4 py-4 xl:px-5">
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-saffron transition-transform duration-300 group-hover:scale-x-100"
                    />
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-saffron">
                      {leader.role}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-semibold text-ink leading-tight xl:text-2xl">
                      {leader.name}
                    </h3>
                  </figcaption>
                </figure>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        {/* Editorial Messages Reader */}
        <Reveal
          delay={0.14}
          className="mt-16 overflow-hidden rounded-sm border border-border bg-surface/65 lg:mt-20"
        >
          <div className="grid lg:grid-cols-12">
            {/* Sidebar tabs */}
            <div className="flex flex-col justify-between border-b border-border bg-surface p-6 sm:p-8 lg:col-span-4 lg:border-r lg:border-b-0 lg:p-10">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-maroon">
                  Leadership Desks
                </p>
                <h3 className="mt-2 font-display text-3xl font-semibold text-ink leading-tight">
                  Words to students &amp; parents
                </h3>
              </div>

              <div
                role="tablist"
                aria-label="Leadership messages"
                className="mt-8 flex flex-wrap gap-2 lg:flex-col lg:gap-0 lg:divide-y lg:divide-border-strong/60 lg:border-y lg:border-border-strong/60"
              >
                {LEADERSHIP_MESSAGES.map((msg) => {
                  const active = msg.id === activeId;
                  return (
                    <button
                      key={msg.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveId(msg.id)}
                      className={cn(
                        "relative px-4 py-2.5 text-left transition-colors lg:w-full lg:px-0 lg:py-4",
                        active
                          ? "rounded-full bg-maroon text-white lg:rounded-none lg:bg-transparent lg:text-maroon-deep"
                          : "rounded-full border border-border-strong text-muted-foreground hover:text-foreground lg:rounded-none lg:border-0",
                      )}
                    >
                      <span className="font-display text-lg font-semibold lg:text-xl">
                        {msg.tab}
                      </span>
                      {active && (
                        <motion.span
                          layoutId="message-accent"
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="hidden h-0.5 w-10 bg-saffron lg:mt-1.5 lg:block"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Reader Content */}
            <div className="p-6 sm:p-10 lg:col-span-8 lg:p-12">
              <Quote className="h-9 w-9 text-saffron/45" aria-hidden="true" />
              <div className="mt-4 min-h-[14rem] sm:min-h-[17rem]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    role="tabpanel"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="space-y-4 text-[0.975rem] leading-[1.82] text-foreground/88">
                      {current.paragraphs.map((para) => (
                        <p key={para.slice(0, 28)}>{para}</p>
                      ))}
                    </div>
                    <footer className="mt-8 border-t border-border pt-5">
                      <p className="font-display text-2xl font-semibold text-maroon-deep">
                        {current.author}
                      </p>
                      <p className="mt-0.5 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                        {current.designation}
                      </p>
                    </footer>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
