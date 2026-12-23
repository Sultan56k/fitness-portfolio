"use client";

import dynamic from "next/dynamic";
import { Suspense, useEffect, useState } from "react";
import type { MotionValue } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  isCapableOfHeroScene,
  isWebGLAvailable,
  whenIdleAfterLoad,
} from "@/lib/webgl";
import { HeroSceneFallback } from "./HeroSceneFallback";
import { cn } from "@/lib/utils";

const HeroScene = dynamic(
  () => import("./HeroScene").then((mod) => mod.HeroScene),
  {
    ssr: false,
    loading: () => <HeroSceneFallback />,
  },
);

interface HeroCanvasProps {
  className?: string;
  /** Hero scroll progress (0→1), forwarded to the 3D scene. */
  scrollProgress?: MotionValue<number>;
  /** Fires when the dumbbell lands, cueing the hero's DOM labels. */
  onSettled?: () => void;
}

/**
 * Full-bleed 3D layer for the hero. Deliberately has no panel, border or
 * min-height of its own — it fills whatever box the hero gives it, and the
 * scene inside reframes itself to match (see useResponsiveFraming).
 *
 * Not exposed to assistive tech: the hero's visible text and DOM labels already
 * convey everything this depicts, so announcing it again would be redundant.
 */
export function HeroCanvas({
  className,
  scrollProgress,
  onSettled,
}: HeroCanvasProps) {
  const reducedMotion = useReducedMotion();
  /**
   * null = not decided yet (fallback shown), true = load the 3D scene,
   * false = keep the fallback for good.
   */
  const [webglReady, setWebglReady] = useState<boolean | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (!isCapableOfHeroScene()) {
      setWebglReady(false);
      return;
    }
    // The decision is made now, but the ~950KB scene bundle is only requested
    // once the page has loaded and gone idle. Previously it began downloading
    // and parsing the moment the page hydrated, competing with the hero text
    // and the rest of the page for bandwidth and the main thread — on mobile
    // that was the single largest contributor to the slow first load. The
    // fallback is designed to occupy the same frame, so the swap is seamless.
    // The WebGL probe itself creates a throwaway GL context, so it waits too.
    return whenIdleAfterLoad(() => setWebglReady(isWebGLAvailable()));
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    setIsMobile(query.matches);

    const onChange = (event: MediaQueryListEvent) => setIsMobile(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const useFallback = reducedMotion || webglReady === false;

  // The fallback stands in for the canvas, so it must reveal the labels too —
  // otherwise they'd never appear for reduced-motion or no-WebGL visitors.
  // Reduced motion never shows the scene, so there is no reason to make its
  // labels wait for the idle-time decision either.
  useEffect(() => {
    if (webglReady === null && !reducedMotion) return;
    if (useFallback) onSettled?.();
  }, [webglReady, useFallback, reducedMotion, onSettled]);

  return (
    <div className={cn("relative h-full w-full", className)} aria-hidden="true">
      {webglReady === null ? (
        <HeroSceneFallback />
      ) : useFallback ? (
        <HeroSceneFallback animated={!reducedMotion} />
      ) : (
        <Suspense fallback={<HeroSceneFallback />}>
          <HeroScene
            isMobile={isMobile}
            reducedMotion={reducedMotion}
            scrollProgress={scrollProgress}
            onSettled={onSettled}
          />
        </Suspense>
      )}
    </div>
  );
}
