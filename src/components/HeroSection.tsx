"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { SCHOOL } from "@/data/school";
import { BorderBeam, ShinyText } from "@/components/ui/effects";

export function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="top"
      className="relative flex min-h-[86svh] items-end overflow-hidden bg-[#1D1512] pt-24 pb-12 sm:min-h-[82svh] sm:items-center sm:pt-28 sm:pb-14 md:pt-36 lg:min-h-[min(92svh,52rem)] lg:pt-40 lg:pb-16"
    >
      {/* Full-bleed Gyan Bhawan Campus Photograph */}
      <img
        src={SCHOOL.heroImage}
        alt="Gyan Bhawan building at Saraswati Vidya Mandir Senior Secondary School, Kamla Nagar, Agra"
        fetchPriority="high"
        className={`absolute inset-0 h-full w-full object-cover object-[center_42%] ${
          reduce ? "" : "animate-hero-pan"
        }`}
      />

      {/* Rich Editorial Gradients — warm espresso/maroon depth preserving sunlit campus on right */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#1A110E]/92 via-[#241612]/72 to-[#1A110E]/22"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#1A110E]/88 via-transparent to-[#1A110E]/35"
      />

      {/* Subtle architectural frame lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#E6B87A]/40 to-transparent"
      />

      <div className="editorial-container relative z-10 w-full">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Masthead */}
          <div className="lg:col-span-8">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-x-4 gap-y-2"
            >
              <span className="font-devanagari text-sm font-medium tracking-wide sm:text-base">
                <ShinyText>{SCHOOL.mottoDevanagari}</ShinyText>
              </span>
              <span className="h-3.5 w-px bg-[#E6B87A]/40" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#EFE3D2]/85">
                {SCHOOL.mottoTranslation}
              </span>
            </motion.div>

            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-display text-[clamp(2.15rem,5.2vw,4.75rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-[#FFFCF7]"
            >
              Empowering Students for{" "}
              <span className="relative inline-block">
                <span className="relative z-10">Excellence</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-[-0.06em] bottom-[0.06em] -z-0 h-[0.26em] -rotate-1 rounded-sm bg-[#C87B1B]/60"
                />
              </span>{" "}
              <span className="font-medium italic">
                <ShinyText>&amp; Character.</ShinyText>
              </span>
            </motion.h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-2xl text-[0.95rem] leading-[1.7] text-[#F1E6D8]/88 sm:mt-6 sm:text-[1.075rem]"
            >
              At Saraswati Vidya Mandir Senior Secondary School, Kamla Nagar, Agra, we blend
              Indian values, ethics, and NEP-aligned innovation—fostering curiosity, creativity,
              and academic distinction from LKG to Class XII.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            >
              <a
                href="#contact"
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#E6B87A] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#241310] transition-all duration-300 hover:bg-[#F1C98B] hover:shadow-lg sm:w-auto"
              >
                Enquire for Admission
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
              <a
                href="/downloads/school-prospectus.pdf"
                download="SVM-Agra-School-Prospectus.pdf"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#F5EBDC]/35 bg-[#1C1210]/40 px-6 py-3.5 text-sm font-medium tracking-wide text-[#FFFCF7] backdrop-blur-xs transition-colors hover:border-[#E6B87A]/70 hover:bg-[#1C1210]/65 sm:w-auto"
              >
                <Download className="h-4 w-4 text-[#E6B87A]" aria-hidden="true" />
                Download Prospectus
              </a>
            </motion.div>

            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.48 }}
              className="mt-8 inline-flex items-center gap-2 text-xs tracking-wide text-[#EFE3D2]/75"
            >
              <MapPin className="h-3.5 w-3.5 text-[#E6B87A]" aria-hidden="true" />
              <span>{SCHOOL.fullAddress}</span>
              <span className="hidden sm:inline text-[#E6B87A]/60">·</span>
              <span className="hidden sm:inline">Gyan Bhawan Campus</span>
            </motion.div>
          </div>

          {/* Right Editorial Prospectus Card */}
          <motion.aside
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Key school credentials"
            className="hidden lg:col-span-4 lg:block"
          >
            <div className="relative overflow-hidden rounded-sm border border-[#E6B87A]/25 bg-[#1C1310]/76 p-5 text-[#FBF6EE] backdrop-blur-md xl:p-7">
              <BorderBeam duration={11} color="#E6B87A" />
              <div className="flex items-center gap-3 border-b border-white/12 pb-4 xl:gap-3.5 xl:pb-5">
                <img
                  src={SCHOOL.logo}
                  alt="Vidya Bharati emblem"
                  className="h-14 w-auto shrink-0 object-contain drop-shadow-sm xl:h-16"
                />
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E6B87A]">
                    CBSE Affiliated
                  </p>
                  <p className="mt-0.5 whitespace-nowrap font-display text-xl font-semibold leading-none tabular-nums xl:text-2xl">
                    No. {SCHOOL.affiliationNo}
                  </p>
                  <p className="mt-1 whitespace-nowrap text-xs text-[#E8DAC8]/75 tabular-nums">
                    School Code · {SCHOOL.schoolCode}
                  </p>
                </div>
              </div>

              <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 xl:gap-x-5 xl:gap-y-5">
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.18em] text-[#E8DAC8]/65">
                    Classes
                  </dt>
                  <dd className="mt-1 whitespace-nowrap font-display text-xl font-semibold text-white xl:text-2xl">
                    LKG – XII
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.18em] text-[#E8DAC8]/65">
                    Campus Area
                  </dt>
                  <dd className="mt-1 whitespace-nowrap font-display text-xl font-semibold text-white tabular-nums xl:text-2xl">
                    8,541 <span className="text-xs font-normal text-[#E6B87A] xl:text-sm">sq. m.</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.18em] text-[#E8DAC8]/65">
                    Educators
                  </dt>
                  <dd className="mt-1 whitespace-nowrap font-display text-xl font-semibold text-white tabular-nums xl:text-2xl">
                    62 <span className="text-[11px] font-sans text-[#E8DAC8]/70 xl:text-xs">PGT &amp; TGT</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.18em] text-[#E8DAC8]/65">
                    Laboratories
                  </dt>
                  <dd className="mt-1 whitespace-nowrap font-display text-xl font-semibold text-white tabular-nums xl:text-2xl">
                    8 <span className="text-[11px] font-sans text-[#E8DAC8]/70 xl:text-xs">75 sq. m.</span>
                  </dd>
                </div>
              </dl>

              <a
                href="#notices"
                className="mt-6 flex items-center justify-between border-t border-white/12 pt-4 text-xs font-medium uppercase tracking-[0.16em] text-[#F1C98B] transition-colors hover:text-white"
              >
                <span>View Latest Notices</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
