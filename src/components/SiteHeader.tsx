"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "motion/react";
import { LogIn, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { NAV_LINKS, SCHOOL } from "@/data/school";
import { ScrollProgress } from "@/components/ui/effects";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 48);
  });

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[100]">
        {/* Top institutional credential bar — collapses softly on scroll */}
        <div
          className={cn(
            "hidden border-b border-white/10 bg-[#2C100E] text-[11px] text-[#F4EAE0]/85 transition-all duration-300 md:block",
            scrolled ? "h-0 overflow-hidden opacity-0 border-b-0" : "h-9 opacity-100",
          )}
        >
          <div className="editorial-container flex h-full items-center justify-between gap-4 whitespace-nowrap">
            <div className="min-w-0 flex items-center gap-3.5 tracking-wide lg:gap-4 xl:gap-5">
              <span className="inline-flex shrink-0 items-center gap-1.5">
                <MapPin className="h-3 w-3 shrink-0 text-[#E6B87A]" aria-hidden="true" />
                {SCHOOL.address}
              </span>
              <span className="h-3 w-px shrink-0 bg-white/15" aria-hidden="true" />
              <span className="shrink-0 tabular-nums text-[#E6B87A]/95">
                CBSE Aff. No. {SCHOOL.affiliationNo}
              </span>
              <span className="hidden h-3 w-px shrink-0 bg-white/15 xl:block" aria-hidden="true" />
              <span className="hidden shrink-0 tabular-nums xl:inline">
                School Code {SCHOOL.schoolCode}
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-3.5 lg:gap-4 xl:gap-5">
              <a
                href={SCHOOL.phoneHref}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#E6B87A]"
              >
                <Phone className="h-3 w-3 text-[#E6B87A]" aria-hidden="true" />
                <span className="tabular-nums">{SCHOOL.phone}</span>
              </a>
              <a
                href={SCHOOL.emailHref}
                className="hidden items-center gap-1.5 transition-colors hover:text-[#E6B87A] xl:inline-flex"
              >
                <Mail className="h-3 w-3 text-[#E6B87A]" aria-hidden="true" />
                <span>{SCHOOL.email}</span>
              </a>
              <span className="h-3 w-px shrink-0 bg-white/15" aria-hidden="true" />
              <a
                href={SCHOOL.loginHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-[#E6B87A] transition-colors hover:text-white"
              >
                <LogIn className="h-3 w-3" aria-hidden="true" />
                <span>Login</span>
              </a>
            </div>
          </div>
        </div>

        {/* Main navigation bar */}
        <div
          className={cn(
            "transition-all duration-300",
            scrolled
              ? "border-b border-border bg-background/95 shadow-soft backdrop-blur-md"
              : "border-b border-white/12 bg-gradient-to-b from-[#171210]/80 to-[#171210]/35 backdrop-blur-sm",
          )}
        >
          <div className="editorial-container flex h-[4.5rem] items-center justify-between gap-3 lg:h-20 lg:gap-4">
            {/* Brand Lockup */}
            <a href="#top" className="group flex min-w-0 items-center gap-2.5 sm:gap-3">
              <img
                src={SCHOOL.logo}
                alt="Saraswati Vidya Mandir Vidya Bharati emblem"
                className="h-11 w-auto shrink-0 object-contain drop-shadow-sm transition-transform duration-300 group-hover:scale-105 sm:h-12 xl:h-13"
              />
              <div className="min-w-0 leading-tight">
                <span
                  className={cn(
                    "block truncate font-display text-[1.08rem] font-semibold tracking-tight transition-colors sm:text-[1.275rem] lg:text-[1.2rem] xl:text-[1.42rem]",
                    scrolled ? "text-maroon-deep" : "text-white",
                  )}
                >
                  {SCHOOL.shortName}
                </span>
                <span
                  className={cn(
                    "block truncate text-[10px] font-medium uppercase tracking-[0.13em] transition-colors sm:tracking-[0.17em]",
                    scrolled ? "text-muted-foreground" : "text-[#F0E3D1]/80",
                  )}
                >
                  Sr. Sec. School
                  <span className="hidden sm:inline lg:hidden xl:inline"> · Kamla Nagar, Agra</span>
                </span>
              </div>
            </a>

            {/* Desktop Nav */}
            <nav
              aria-label="Primary navigation"
              className="hidden shrink-0 items-center gap-0.5 lg:flex xl:gap-1.5"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "whitespace-nowrap rounded-full px-2.5 py-2 text-[12.5px] font-medium tracking-wide transition-colors xl:px-3 xl:text-[13px]",
                    scrolled
                      ? "text-foreground/80 hover:bg-surface hover:text-maroon"
                      : "text-white/90 hover:bg-white/10 hover:text-white",
                  )}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden shrink-0 items-center lg:flex">
              <a
                href="#contact"
                className={cn(
                  "inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-[12.5px] font-semibold tracking-wide transition-all duration-300 xl:px-5 xl:py-2.5 xl:text-[13px]",
                  scrolled
                    ? "bg-maroon text-white hover:bg-maroon-deep hover:shadow-card"
                    : "bg-[#E6B87A] text-[#221411] hover:bg-[#F0C88F]",
                )}
              >
                Enquire Now
              </a>
            </div>

            {/* Mobile Menu Trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={cn(
                "grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-colors lg:hidden",
                scrolled
                  ? "border-border bg-card text-foreground hover:border-maroon"
                  : "border-white/25 bg-white/10 text-white hover:bg-white/20",
              )}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          {/* Magic UI ScrollProgress hairline */}
          <ScrollProgress className={scrolled ? "opacity-100" : "opacity-60"} />
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[110] bg-[#140E0C]/60 backdrop-blur-xs lg:hidden"
              aria-hidden="true"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 z-[120] flex w-full max-w-xs flex-col bg-background shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-border px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <img
                    src={SCHOOL.logo}
                    alt="SVM emblem"
                    className="h-11 w-auto shrink-0 object-contain"
                  />
                  <div className="leading-tight">
                    <p className="font-display text-lg font-semibold text-maroon-deep">
                      SVM Agra
                    </p>
                    <p className="font-devanagari text-[11px] text-saffron">
                      {SCHOOL.mottoDevanagari}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="grid h-9 w-9 place-items-center rounded-full border border-border text-foreground hover:border-maroon"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-5 py-6">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="border-b border-border/60 py-3 font-display text-xl font-medium text-foreground transition-colors hover:text-maroon"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href={SCHOOL.loginHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-border-strong bg-surface px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-maroon hover:text-maroon"
                >
                  <LogIn className="h-4 w-4 text-maroon" aria-hidden="true" />
                  <span>Login</span>
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 inline-flex items-center justify-center rounded-full bg-maroon px-5 py-3 text-sm font-semibold text-white"
                >
                  Enquire for Admission
                </a>
              </nav>

              <div className="border-t border-border bg-surface px-5 py-4 text-xs text-muted-foreground space-y-1.5">
                <p className="font-semibold text-foreground tabular-nums">
                  CBSE No. {SCHOOL.affiliationNo} · Code {SCHOOL.schoolCode}
                </p>
                <p>{SCHOOL.address}</p>
                <a href={SCHOOL.phoneHref} className="block font-medium text-maroon tabular-nums">
                  {SCHOOL.phone}
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
