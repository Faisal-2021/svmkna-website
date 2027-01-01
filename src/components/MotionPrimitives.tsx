"use client";

import React, { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Editorial reveal — crisp vertical lift with subtle fade, triggered once on scroll.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 20,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: Math.min(y, 14) }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: Math.min(y, 14) }}
      transition={{ duration: 0.45, delay: Math.min(delay, 0.16), ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Mask-reveal editorial display heading — lines slide up smoothly like print plates.
 */
export function EditorialHeading({
  text,
  className,
  as: Tag = "h2",
  delay = 0,
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const words = text.split(" ");

  if (reduce) return <Tag className={className}>{text}</Tag>;

  const MotionTag = motion[Tag] as typeof motion.h2;

  return (
    <MotionTag ref={ref} className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden align-bottom pb-[0.06em]">
          <motion.span
            aria-hidden="true"
            className="inline-block"
            initial={{ y: "105%", opacity: 0 }}
            animate={inView ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }}
            transition={{
              duration: 0.45,
              delay: delay + i * 0.03,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

/**
 * Crisp Indian-locale tabular number counter for verified institutional statistics.
 */
export function StatCounter({
  value,
  className,
  grouping = true,
}: {
  value: number;
  className?: string;
  grouping?: boolean;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const [display, setDisplay] = useState(value);
  const animatedRef = useRef(false);

  const fmt = (n: number) =>
    new Intl.NumberFormat("en-IN", { useGrouping: grouping, maximumFractionDigits: 0 }).format(n);

  useEffect(() => {
    if (!inView || reduce || animatedRef.current) return;
    animatedRef.current = true;
    const startVal = Math.max(0, Math.floor(value * 0.45));
    const controls = animate(startVal, value, {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
      onComplete: () => setDisplay(value),
    });
    const guard = window.setTimeout(() => setDisplay(value), 1200);
    return () => {
      controls.stop();
      window.clearTimeout(guard);
    };
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {fmt(display)}
    </span>
  );
}

/**
 * Eyebrow pill badge — blends Al-Falah's refined pill indicator with SVM's warm brass heritage.
 */
export function Eyebrow({
  children,
  light = false,
  className,
}: {
  children: React.ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em]",
        light
          ? "border-[#E6B87A]/30 bg-white/[0.06] text-[#F1C98B] backdrop-blur-xs"
          : "border-saffron/30 bg-saffron-soft/80 text-maroon-deep",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          light ? "bg-[#F0C684]" : "bg-saffron",
        )}
      />
      <span>{children}</span>
    </div>
  );
}
