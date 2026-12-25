"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * The app's signature reveal: content presses into place like a rubber stamp
 * (scale 1.16 → 1.0) with a brief ink-bleed (blur → sharp). Triggered on
 * scroll-into-view. Honors prefers-reduced-motion.
 */
export function StampReveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "span";
}) {
  const MotionTag = motion[as] as typeof motion.div;

  return (
    <MotionTag
      data-reveal=""
      className={className}
      initial={{ opacity: 0, scale: 1.14, filter: "blur(7px)" }}
      whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      transition={{ type: "spring", stiffness: 220, damping: 24, delay }}
      viewport={{ once: true, margin: "32px 0px" }}
    >
      {children}
    </MotionTag>
  );
}

/** Simpler fade-up for finer-grained staggered lists. */
export function FadeUp({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "span";
}) {
  const MotionTag = motion[as] as typeof motion.div;
  return (
    <MotionTag
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "32px 0px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}
