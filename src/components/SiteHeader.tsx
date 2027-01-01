"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import {
  Award,
  Bell,
  BookOpen,
  ChevronDown,
  FileText,
  FlaskConical,
  HelpCircle,
  Images,
  LogIn,
  Mail,
  MapPin,
  Menu,
  Phone,
  School,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import { NAV_MENU, SCHOOL, type NavDropdownChild, type NavMenuItem } from "@/data/school";
import { ScrollProgress } from "@/components/ui/effects";
import { usePreviewModal } from "@/components/PreviewModal";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<NavDropdownChild["icon"], typeof School> = {
  school: School,
  users: Users,
  award: Award,
  book: BookOpen,
  flask: FlaskConical,
  images: Images,
  shield: ShieldCheck,
  bell: Bell,
  file: FileText,
  help: HelpCircle,
  phone: Phone,
};

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const { openPreview } = usePreviewModal();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 48);
  });

  // Close dropdowns/drawer on Escape or outside click
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setOpenGroup(null);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenGroup(null);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const handleGroupEnter = (label: string) => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenGroup(label);
  };

  const handleGroupLeave = () => {
    closeTimerRef.current = window.setTimeout(() => {
      setOpenGroup(null);
    }, 120);
  };

  return (
    <>
      <header ref={headerRef} className="fixed inset-x-0 top-0 z-[100]">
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

        {/* Main navigation bar — enhanced Al-Falah multi-link dropdown style */}
        <div
          className={cn(
            "transition-all duration-300",
            scrolled
              ? "border-b border-border bg-background/95 shadow-soft backdrop-blur-md"
              : "border-b border-white/12 bg-gradient-to-b from-[#171210]/82 to-[#171210]/38 backdrop-blur-sm",
          )}
        >
          <div className="editorial-container flex h-[4.5rem] items-center justify-between gap-3 lg:h-20 lg:gap-4">
            {/* Brand Lockup */}
            <a href="#top" className="group flex min-w-0 items-center gap-2.5 sm:gap-3">
              <img
                src={SCHOOL.logo}
                alt="Saraswati Vidya Mandir Vidya Bharati emblem"
                width={36}
                height={52}
                loading="eager"
                decoding="sync"
                className="h-11 w-auto shrink-0 object-contain drop-shadow-sm transition-transform duration-300 group-hover:scale-105 sm:h-12 xl:h-13"
              />
              <div className="min-w-0 leading-tight">
                <span
                  className={cn(
                    "block truncate font-display text-[1.06rem] font-semibold tracking-tight transition-colors sm:text-[1.22rem] lg:text-[1.2rem] xl:text-[1.35rem]",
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

            {/* Desktop Multi-Link Dropdown Navigation */}
            <nav
              aria-label="Primary navigation"
              className="hidden shrink-0 items-center gap-0.5 lg:flex xl:gap-1"
            >
              {NAV_MENU.map((item) => {
                if (item.kind === "link") {
                  const isHome = item.label === "Home";
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={(e) => {
                        setOpenGroup(null);
                        if (!isHome) {
                          e.preventDefault();
                          openPreview(item.label);
                        }
                      }}
                      className={cn(
                        "whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium tracking-wide transition-colors xl:px-3.5",
                        scrolled
                          ? "text-foreground/80 hover:bg-surface hover:text-maroon"
                          : "text-white/90 hover:bg-white/10 hover:text-white",
                      )}
                    >
                      {item.label}
                    </a>
                  );
                }

                const isOpen = openGroup === item.label;
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => handleGroupEnter(item.label)}
                    onMouseLeave={handleGroupLeave}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenGroup(isOpen ? null : item.label)}
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      className={cn(
                        "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium tracking-wide transition-colors xl:px-3.5",
                        isOpen
                          ? scrolled
                            ? "bg-surface text-maroon"
                            : "bg-white/12 text-[#F5D095]"
                          : scrolled
                            ? "text-foreground/80 hover:bg-surface hover:text-maroon"
                            : "text-white/90 hover:bg-white/10 hover:text-white",
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 opacity-75 transition-transform duration-200",
                          isOpen && "rotate-180 opacity-100",
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-1/2 top-full z-50 w-[19rem] -translate-x-1/2 pt-2.5"
                        >
                          <div className="overflow-hidden rounded-xl border border-border-strong/70 bg-card p-2 shadow-editorial">
                            <div className="border-b border-border/70 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-saffron">
                              {item.label}
                            </div>
                            <ul className="mt-1 space-y-0.5">
                              {item.children.map((child) => {
                                const Icon = ICON_MAP[child.icon];
                                return (
                                  <li key={child.label}>
                                    <a
                                      href={child.href}
                                      onClick={(e) => {
                                        e.preventDefault();
                                        setOpenGroup(null);
                                        openPreview(child.label);
                                      }}
                                      className="group/item flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-surface"
                                    >
                                      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-md bg-saffron-soft/80 text-maroon transition-colors group-hover/item:bg-maroon group-hover/item:text-white">
                                        <Icon className="h-4 w-4" aria-hidden="true" />
                                      </span>
                                      <span className="min-w-0">
                                        <span className="block text-[13px] font-semibold text-ink transition-colors group-hover/item:text-maroon">
                                          {child.label}
                                        </span>
                                        <span className="mt-0.5 block text-[11px] leading-snug text-muted-foreground">
                                          {child.description}
                                        </span>
                                      </span>
                                    </a>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden shrink-0 items-center lg:flex">
              <a
                href="#contact"
                className={cn(
                  "inline-flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-[12.5px] font-semibold tracking-wide transition-all duration-300 xl:text-[13px]",
                  scrolled
                    ? "bg-maroon text-white shadow-soft hover:-translate-y-0.5 hover:bg-maroon-deep hover:shadow-card"
                    : "bg-[#E6B87A] text-[#221411] hover:-translate-y-0.5 hover:bg-[#F0C88F]",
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

      {/* Mobile Slide-Over Drawer with Accordion Groups */}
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
              className="fixed inset-y-0 right-0 z-[120] flex h-dvh w-full max-w-xs flex-col bg-background shadow-2xl lg:hidden"
            >
              <div className="flex shrink-0 items-center justify-between border-b border-border px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <img
                    src={SCHOOL.logo}
                    alt="SVM emblem"
                    width={30}
                    height={44}
                    loading="eager"
                    decoding="sync"
                    className="h-11 w-[30px] shrink-0 object-contain"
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

              <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto px-4 py-5">
                {NAV_MENU.map((item) => {
                  if (item.kind === "link") {
                    const isHome = item.label === "Home";
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={(e) => {
                          setMobileOpen(false);
                          if (!isHome) {
                            e.preventDefault();
                            openPreview(item.label);
                          }
                        }}
                        className="border-b border-border/60 px-2 py-3 font-display text-xl font-medium text-foreground transition-colors hover:text-maroon"
                      >
                        {item.label}
                      </a>
                    );
                  }
                  return (
                    <MobileNavGroup
                      key={item.label}
                      item={item}
                      onSelect={(label) => {
                        setMobileOpen(false);
                        openPreview(label);
                      }}
                    />
                  );
                })}

              </nav>

              <div className="shrink-0 space-y-2 border-t border-border bg-background px-4 pt-3 pb-3">
                <a
                  href={SCHOOL.loginHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border-strong bg-surface px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-maroon hover:text-maroon"
                >
                  <LogIn className="h-4 w-4 text-maroon" aria-hidden="true" />
                  <span>Login</span>
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center rounded-full bg-maroon px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-maroon-deep"
                >
                  Enquire for Admission
                </a>
              </div>

              <div className="shrink-0 border-t border-border bg-surface px-5 py-3.5 text-xs text-muted-foreground space-y-1">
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

function MobileNavGroup({
  item,
  onSelect,
}: {
  item: Extract<NavMenuItem, { kind: "group" }>;
  onSelect: (label: string) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-border/60">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between px-2 py-3 text-left font-display text-xl font-medium text-foreground transition-colors hover:text-maroon"
      >
        <span>{item.label}</span>
        <ChevronDown
          className={cn("h-4 w-4 text-saffron transition-transform duration-200", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden pb-2"
          >
            {item.children.map((child) => {
              const Icon = ICON_MAP[child.icon];
              return (
                <li key={child.label}>
                  <a
                    href={child.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelect(child.label);
                    }}
                    className="flex items-center gap-3 rounded-lg px-2 py-2.5 text-sm transition-colors hover:bg-surface"
                  >
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-saffron-soft text-maroon">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-semibold text-foreground">{child.label}</span>
                      <span className="block text-[11px] text-muted-foreground">
                        {child.description}
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
