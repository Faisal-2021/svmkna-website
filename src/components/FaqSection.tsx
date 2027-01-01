"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { FAQS, SCHOOL } from "@/data/school";
import { Eyebrow, Reveal } from "@/components/MotionPrimitives";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-background py-20 sm:py-24 lg:py-28">
      <div className="editorial-container">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-4">
            <Eyebrow>Frequently Asked</Eyebrow>
            <Reveal delay={0.05}>
              <h2 className="mt-4 font-display text-[clamp(2rem,3.8vw,2.9rem)] font-semibold leading-[1.1] text-ink">
                Questions parents{" "}
                <span className="italic text-gradient-gold">often ask</span>
              </h2>
            </Reveal>
            <p className="mt-4 text-sm leading-[1.75] text-muted-foreground">
              Key verified facts regarding CBSE affiliation, facilities, transport safety, and how
              to request official school documents. For anything else, contact the office at{" "}
              <a
                href={SCHOOL.phoneHref}
                className="font-semibold text-maroon hover:underline tabular-nums"
              >
                {SCHOOL.phone}
              </a>
              .
            </p>
          </div>

          {/* Right Accessible Accordion */}
          <Reveal delay={0.08} className="lg:col-span-8">
            <ul className="divide-y divide-border rounded-sm border border-border bg-card shadow-soft">
              {FAQS.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <li key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${idx}`}
                      className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-ivory sm:px-7 sm:py-6"
                    >
                      <span className="font-display text-xl font-semibold leading-snug text-ink sm:text-[1.35rem]">
                        {item.question}
                      </span>
                      <span
                        className={cn(
                          "mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-all duration-300",
                          isOpen
                            ? "rotate-45 border-maroon bg-maroon text-white"
                            : "border-border-strong text-maroon",
                        )}
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${idx}`}
                          role="region"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-6 text-sm leading-[1.78] text-muted-foreground sm:px-7">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
