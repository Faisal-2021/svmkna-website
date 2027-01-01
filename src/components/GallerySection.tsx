"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_ITEMS, type GalleryCategory } from "@/data/school";
import { Eyebrow, Reveal } from "@/components/MotionPrimitives";
import { cn } from "@/lib/utils";

const CATEGORIES: GalleryCategory[] = [
  "All",
  "Campus & Labs",
  "Sports & Yoga",
  "Cultural & Arts",
  "Student Life",
];

export function GallerySection() {
  const [category, setCategory] = useState<GalleryCategory>("All");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const visible = useMemo(
    () =>
      category === "All"
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === category),
    [category],
  );

  const close = useCallback(() => setLightboxIdx(null), []);
  const prev = useCallback(() => {
    setLightboxIdx((cur) => (cur === null ? null : (cur - 1 + visible.length) % visible.length));
  }, [visible.length]);
  const next = useCallback(() => {
    setLightboxIdx((cur) => (cur === null ? null : (cur + 1) % visible.length));
  }, [visible.length]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIdx, close, prev, next]);

  return (
    <section id="gallery" className="border-y border-border bg-surface py-20 sm:py-28 lg:py-32">
      <div className="editorial-container">
        {/* Header & Category Filters */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>Campus Life Gallery</Eyebrow>
            <Reveal delay={0.05}>
              <h2 className="mt-4 font-display text-[clamp(2rem,4.2vw,3.1rem)] font-semibold leading-[1.09] text-ink">
                Glimpses of life at{" "}
                <span className="italic text-gradient-gold">SVM, Kamla Nagar</span>
              </h2>
            </Reveal>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery photos"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setCategory(cat);
                    setLightboxIdx(null);
                  }}
                  className={cn(
                    "rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition-all",
                    active
                      ? "border-maroon bg-maroon text-white"
                      : "border-border-strong bg-card text-foreground/80 hover:border-maroon hover:text-maroon",
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Photo Grid */}
        <motion.div
          layout
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((item, idx) => (
              <motion.button
                key={item.src}
                layout
                type="button"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setLightboxIdx(idx)}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onFocus={() => setHoveredIdx(idx)}
                onBlur={() => setHoveredIdx(null)}
                className={cn(
                  "group relative block h-[17rem] w-full overflow-hidden rounded-sm border border-border bg-card text-left shadow-soft transition-all duration-500 ease-out focus:outline-none focus:ring-2 focus:ring-saffron sm:h-[20rem] lg:h-[22rem]",
                  category === "All" && item.span === "md:col-span-2" ? "sm:col-span-2" : "",
                  hoveredIdx !== null && hoveredIdx !== idx
                    ? "lg:opacity-72 lg:scale-[0.985]"
                    : "opacity-100",
                )}
              >
                <img
                  src={item.src}
                  alt={`${item.title} — ${item.caption}`}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                />
                {/* Aceternity FocusCards diagonal glare sweep */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 translate-x-[-130%] bg-gradient-to-r from-transparent via-white/22 to-transparent transition-transform duration-[950ms] ease-out group-hover:translate-x-[130%] motion-reduce:hidden"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181210]/85 via-[#181210]/15 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
                <span className="absolute top-3.5 right-3.5 grid h-8 w-8 place-items-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-xs transition-opacity group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F0C684]">
                    {item.category}
                  </p>
                  <p className="mt-1 font-display text-2xl font-semibold leading-tight">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-white/80 line-clamp-2">{item.caption}</p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Accessible Full-Screen Lightbox — portaled to document.body to sit above header & sticky bar */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {lightboxIdx !== null && visible[lightboxIdx] && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={visible[lightboxIdx].title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[150] flex flex-col items-center justify-center bg-[#120D0B]/95 p-4 backdrop-blur-sm sm:p-8"
                onClick={close}
              >
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close image preview"
                  className="absolute top-5 right-5 z-[1] grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    prev();
                  }}
                  aria-label="Previous photo"
                  className="hidden h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 sm:absolute sm:left-6 sm:top-1/2 sm:grid sm:-translate-y-1/2 lg:left-8"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    next();
                  }}
                  aria-label="Next photo"
                  className="hidden h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 sm:absolute sm:right-6 sm:top-1/2 sm:grid sm:-translate-y-1/2 lg:right-8"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>

                <motion.figure
                  key={visible[lightboxIdx].src}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="flex max-h-[86vh] w-full max-w-5xl flex-col items-center px-2 sm:px-14"
                  onClick={(e) => e.stopPropagation()}
                >
                  <img
                    src={visible[lightboxIdx].src}
                    alt={visible[lightboxIdx].title}
                    className="max-h-[65vh] w-auto max-w-full rounded-sm object-contain shadow-2xl sm:max-h-[72vh]"
                  />
                  <figcaption className="mt-4 text-center text-white sm:mt-5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F0C684] tabular-nums">
                      {visible[lightboxIdx].category} · {lightboxIdx + 1} / {visible.length}
                    </p>
                    <p className="mt-1 font-display text-xl font-semibold sm:text-2xl">
                      {visible[lightboxIdx].title}
                    </p>
                    <p className="mt-1 text-xs text-white/75 sm:text-sm">
                      {visible[lightboxIdx].caption}
                    </p>
                  </figcaption>
                  {/* Mobile-friendly unobstructed controls row */}
                  <div className="mt-4 flex items-center gap-4 sm:hidden">
                    <button
                      type="button"
                      onClick={prev}
                      aria-label="Previous photo"
                      className="grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-white/10 text-white"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      aria-label="Next photo"
                      className="grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-white/10 text-white"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </div>
                </motion.figure>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
