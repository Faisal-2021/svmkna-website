"use client";

import React, { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

/* ═══════════════════════════════════════════════════════════════════════════
 * MAGIC UI PATTERNS — ScrollProgress, BorderBeam, Marquee
 * Restrained editorial adaptations matching SVM's warm heritage palette.
 * ═══════════════════════════════════════════════════════════════════════════ */

/**
 * Magic UI — ScrollProgress
 * Hairline burnished-gold scroll progress bar along the bottom edge of the fixed header.
 */
export function ScrollProgress({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (reduce) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className={cn(
        "pointer-events-none h-[2px] w-full origin-left bg-gradient-to-r from-maroon via-saffron to-[#F0C684]",
        className,
      )}
    />
  );
}

/**
 * Magic UI — BorderBeam
 * Slow, quiet antique-gold highlight beam gliding around a featured card perimeter.
 * Uses pure CSS mask-composite so inner content stays untouched and crisp.
 */
export function BorderBeam({
  className,
  duration = 9,
  color = "#E6B87A",
}: {
  className?: string;
  duration?: number;
  color?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] p-[1px] [mask-composite:exclude] [-webkit-mask-composite:xor]",
        className,
      )}
      style={{
        maskImage: "linear-gradient(#fff 0 0), linear-gradient(#fff 0 0)",
        maskClip: "content-box, border-box",
        WebkitMaskImage: "linear-gradient(#fff 0 0), linear-gradient(#fff 0 0)",
        WebkitMaskClip: "content-box, border-box",
      }}
    >
      <span
        className="absolute inset-[-120%] animate-border-beam motion-reduce:hidden"
        style={{
          ["--beam-duration" as string]: `${duration}s`,
          background: `conic-gradient(from 0deg, transparent 0deg, transparent 295deg, ${color} 335deg, transparent 360deg)`,
        }}
      />
    </span>
  );
}

/**
 * Magic UI — Marquee
 * Smooth infinite horizontal ribbon that pauses cleanly on pointer hover.
 */
export function Marquee({
  children,
  className,
  duration = 40,
  pauseOnHover = true,
}: {
  children: React.ReactNode;
  className?: string;
  duration?: number;
  pauseOnHover?: boolean;
}) {
  return (
    <div className={cn("group relative flex w-full overflow-hidden", className)}>
      <div
        className={cn(
          "flex w-max shrink-0 items-center animate-marquee-scroll motion-reduce:animate-none",
          pauseOnHover && "group-hover:[animation-play-state:paused]",
        )}
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div aria-hidden="true" className="flex shrink-0 items-center">
          {children}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
 * REACT BITS PATTERNS — SpotlightCard, ShinyText
 * ═══════════════════════════════════════════════════════════════════════════ */

/**
 * React Bits — SpotlightCard
 * Subtle cursor-tracking warm brass glow on cards; automatically dormant on touch devices.
 */
export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(200, 123, 27, 0.12)",
}: {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0, opacity: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      opacity: 1,
    });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos((p) => ({ ...p, opacity: 0 }))}
      className={cn("relative overflow-hidden", className)}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 max-md:hidden"
        style={{
          opacity: pos.opacity,
          background: `radial-gradient(280px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 68%)`,
        }}
      />
      <div className="relative z-[1] h-full">{children}</div>
    </div>
  );
}

/**
 * React Bits — ShinyText
 * Dignified, slow metallic gold-leaf sweep across hero mottos and accent phrases.
 */
export function ShinyText({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-block bg-clip-text pr-[0.12em] text-transparent animate-shiny-text motion-reduce:animate-none",
        className,
      )}
      style={{
        backgroundImage:
          "linear-gradient(110deg, #E2B370 25%, #FFF4DD 48%, #E2B370 68%, #D69B4F 100%)",
      }}
    >
      {children}
    </span>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
 * ACETERNITY UI PATTERNS — TracingBeam, WarmAurora
 * ═══════════════════════════════════════════════════════════════════════════ */

/**
 * Aceternity UI — TracingBeam
 * Scroll-linked vertical antique-gold beam alongside sequential content (e.g., notices).
 */
export function TracingBeam({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 55%"],
  });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={ref} className={cn("relative sm:pl-6", className)}>
      {/* Static track + animated brass filament */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1 bottom-1 left-1.5 hidden w-px bg-border-strong/60 sm:block"
      />
      {!reduce && (
        <motion.span
          aria-hidden="true"
          style={{ height }}
          className="pointer-events-none absolute top-1 left-1.5 hidden w-[2px] -translate-x-[0.5px] rounded-full bg-gradient-to-b from-saffron via-maroon to-saffron/40 sm:block"
        />
      )}
      {children}
    </div>
  );
}

/**
 * Aceternity UI — AuroraBackground (warm diya-saffron & deep sindoor edition)
 * Whisper-quiet ambient light drift adding depth to dark editorial sections.
 */
export function WarmAurora({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <div
        className="absolute -inset-[30%] opacity-22 blur-3xl animate-aurora-warm motion-reduce:animate-none"
        style={{
          background:
            "radial-gradient(38% 50% at 18% 30%, rgba(200, 123, 27, 0.42) 0%, transparent 65%)," +
            "radial-gradient(42% 52% at 82% 22%, rgba(110, 31, 26, 0.6) 0%, transparent 65%)," +
            "radial-gradient(46% 56% at 52% 88%, rgba(230, 184, 122, 0.22) 0%, transparent 68%)",
        }}
      />
    </div>
  );
}
