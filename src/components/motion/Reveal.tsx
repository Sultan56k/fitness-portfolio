"use client";

import { motion, type Variants } from "motion/react";
import { cn } from "@/lib/utils";
import {
  buildVariants,
  isThreeD,
  EASE_OUT_EXPO,
  type RevealPreset,
} from "./variants";

type Direction = "up" | "down" | "left" | "right" | "none";

/** Legacy `direction` prop maps onto the preset vocabulary. */
const directionToPreset: Record<Direction, RevealPreset> = {
  up: "fade-up",
  down: "fade-down",
  left: "fade-left",
  right: "fade-right",
  none: "fade",
};

type Tag = "div" | "section" | "article" | "li" | "span" | "ul" | "p";

/**
 * Shared trigger for every reveal: fire as soon as any part of the element
 * crosses a line 8% above the bottom of the viewport.
 *
 * This replaced a fractional `amount` (e.g. "20% of the element visible").
 * A fraction is relative to the element's own height, so a tall block — the
 * stacked pricing cards or the FAQ list on a phone — needed several hundred
 * pixels of scrolling into it before anything appeared, and the page read as
 * empty, lazily-loading space. A viewport-relative line fires at the same
 * moment regardless of how tall the content is.
 */
export const REVEAL_VIEWPORT = {
  amount: "some",
  margin: "0px 0px -8% 0px",
} as const;

interface RevealProps {
  children: React.ReactNode;
  /** Preferred API — picks one of the named entrance presets. */
  preset?: RevealPreset;
  /** Legacy shorthand, still honoured. Ignored when `preset` is set. */
  direction?: Direction;
  delay?: number;
  className?: string;
  /** Stretch or compress the preset's own duration. */
  speed?: number;
  /** Replay the animation every time it re-enters the viewport. */
  repeat?: boolean;
  as?: Tag;
}

/**
 * Single-element scroll reveal built on the shared preset vocabulary.
 * Fires once when the element crosses into view; reduced motion is handled
 * globally by MotionConfig in MotionProvider, which strips transforms and
 * collapses durations to zero.
 */
export function Reveal({
  children,
  preset,
  direction = "up",
  delay = 0,
  className,
  speed = 1,
  repeat = false,
  as = "div",
}: RevealProps) {
  const MotionTag = motion[as];
  const active = preset ?? directionToPreset[direction];
  const variants: Variants = buildVariants(active, delay, speed);

  return (
    <MotionTag
      className={cn(className)}
      style={isThreeD(active) ? { perspective: 1200 } : undefined}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: !repeat, ...REVEAL_VIEWPORT }}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Parent that staggers its RevealItem children. Use for card grids, pill
 * rows, and any list that should cascade rather than land as a block.
 */
export function RevealGroup({
  children,
  className,
  stagger = 0.1,
  delay = 0,
  /** Run the cascade back-to-front. */
  reverse = false,
  repeat = false,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  reverse?: boolean;
  repeat?: boolean;
  as?: "div" | "ul";
}) {
  const MotionTag = motion[as];

  return (
    <MotionTag
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: !repeat, ...REVEAL_VIEWPORT }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
            staggerDirection: reverse ? -1 : 1,
          },
        },
      }}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Child of RevealGroup. Inherits the parent's stagger timing, so it carries
 * no viewport logic of its own. `preset` selects the per-item gesture;
 * `scale` is the legacy shorthand for the scale preset.
 */
export function RevealItem({
  children,
  className,
  scale = false,
  preset,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  scale?: boolean;
  preset?: RevealPreset;
  as?: "div" | "li" | "article" | "span";
}) {
  const MotionTag = motion[as];
  const active: RevealPreset = preset ?? (scale ? "scale" : "fade-up");

  return (
    <MotionTag
      className={cn(className)}
      style={isThreeD(active) ? { perspective: 1200 } : undefined}
      variants={buildVariants(active)}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Reveals its children one line/element at a time from behind a mask edge.
 * Distinct from RevealGroup in that the children slide up out of an
 * overflow-hidden slot rather than fading in place.
 */
export function MaskReveal({
  children,
  className,
  delay = 0,
  stagger = 0.1,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: "div" | "ul";
}) {
  const MotionTag = motion[as];
  const items = Array.isArray(children) ? children : [children];

  return (
    <MotionTag
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, ...REVEAL_VIEWPORT }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {items.map((child, index) => (
        <span key={index} className="block overflow-hidden">
          <motion.span
            className="block"
            variants={{
              hidden: { y: "115%", opacity: 0 },
              visible: {
                y: "0%",
                opacity: 1,
                transition: { duration: 0.75, ease: [...EASE_OUT_EXPO] },
              },
            }}
          >
            {child}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
