"use client";

import { Fragment } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface AnimatedHeadlineProps {
  text: string;
  className?: string;
  id?: string;
  delay?: number;
  /**
   * "span" renders the animated words inside a parent heading the caller owns
   * — used where the heading needs more than this one line (the hero H1 also
   * carries a keyword line).
   */
  as?: "h1" | "h2" | "span";
  /**
   * Play immediately on page load, driven by CSS rather than Motion. For
   * above-the-fold copy only (the hero H1). A Motion entrance is server-rendered
   * at opacity 0 and cannot start until React has downloaded and hydrated, so
   * the page's largest text sat invisible for that whole time. A CSS keyframe
   * starts the moment the HTML is parsed, before any JavaScript runs.
   */
  playOnMount?: boolean;
}

/**
 * Per-word mask reveal: each word sits in an overflow-hidden slot and slides
 * up from below the mask line, staggered. Reads as a premium editorial
 * entrance rather than a plain fade.
 *
 * The full string stays available to screen readers via aria-label while the
 * animated word spans are hidden from the a11y tree.
 *
 * A real space is emitted between word spans. The visual gap comes from CSS
 * padding, but search engines read text content, and without the space node
 * "Online Coaching Services" was extracted as "OnlineCoachingServices" — one
 * unrecognisable token instead of three keywords. Whitespace-only text between
 * flex items is not rendered, so the layout is unchanged.
 */
export function AnimatedHeadline({
  text,
  className,
  id,
  delay = 0,
  as = "h1",
  playOnMount = false,
}: AnimatedHeadlineProps) {
  const words = text.split(" ");
  const MotionTag =
    as === "h1" ? motion.h1 : as === "h2" ? motion.h2 : motion.span;
  const isHeading = as !== "span";

  if (playOnMount) {
    const Tag = as;
    return (
      <Tag
        id={id}
        className={cn("flex flex-wrap", className)}
        aria-label={isHeading ? text : undefined}
      >
        {words.map((word, index) => (
          <Fragment key={`${word}-${index}`}>
            {index > 0 && " "}
            <span
              className="inline-block overflow-hidden pb-[0.12em] pr-[0.25em]"
              aria-hidden={isHeading ? "true" : undefined}
            >
              <span
                className="hero-word inline-block"
                style={{ animationDelay: `${delay + index * 0.07}s` }}
              >
                {word}
              </span>
            </span>
          </Fragment>
        ))}
      </Tag>
    );
  }

  return (
    <MotionTag
      id={id}
      className={cn("flex flex-wrap", className)}
      // aria-label is only valid on the heading roles. In span mode the words
      // themselves stay in the a11y tree instead (see aria-hidden below) — a
      // visually-hidden copy would put the sentence in the HTML twice.
      aria-label={isHeading ? text : undefined}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some", margin: "0px 0px -8% 0px" }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.07, delayChildren: delay },
        },
      }}
    >
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          {index > 0 && " "}
          <span
            className="inline-block overflow-hidden pb-[0.12em] pr-[0.25em]"
            aria-hidden={isHeading ? "true" : undefined}
          >
            {/* No permanent will-change here: one per word across every
                heading on the page pinned dozens of GPU layers in memory for
                the life of the page. Motion promotes each span only while it
                is actually animating. Blur was dropped for the same reason as
                in variants.ts — it repaints on the main thread every frame. */}
            <motion.span
              className="inline-block"
              variants={{
                // The word rises out of the mask while straightening from a
                // slight tilt — the tilt is what separates this from a plain
                // slide-up.
                hidden: {
                  y: "115%",
                  opacity: 0,
                  rotate: 4,
                },
                visible: {
                  y: "0%",
                  opacity: 1,
                  rotate: 0,
                  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
                },
              }}
            >
              {word}
            </motion.span>
          </span>
        </Fragment>
      ))}
    </MotionTag>
  );
}
