"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Wraps the app in Lenis smooth scroll. Disabled entirely under
 * prefers-reduced-motion so native scrolling (and scroll-behavior: auto)
 * takes over.
 *
 * Also publishes normalised scroll velocity to `--scroll-velocity` on the
 * `.velocity-skew` elements (the marquee bands), which CSS uses for a subtle
 * skew during fast flicks, and drives the `is-scrolling` class that
 * suppresses hover-only effects mid-scroll.
 */
export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      // Lenis's own default. This used to be 0.085 with a 0.9 wheel
      // multiplier, which made the page trail noticeably behind the wheel:
      // the "lazy" feel visitors noticed. (A `duration` was also set; Lenis
      // ignores it whenever `lerp` is given, so it is gone.)
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 1,
      // Touch is left native (Lenis's default `syncTouch: false`), so this
      // only affects the rare synced-touch path.
      touchMultiplier: 1.2,
    });

    const root = document.documentElement;
    let idleTimer: ReturnType<typeof setTimeout> | undefined;
    let scrolling = false;
    let lastVelocity = "0";

    /**
     * The velocity is written onto the few elements that read it, not onto
     * <html>. A custom property on the root is inherited by every element in
     * the document, so changing it each frame invalidated style for the whole
     * page on every scroll tick — for the sake of two marquee bands.
     */
    const setVelocity = (value: string) => {
      if (value === lastVelocity) return;
      lastVelocity = value;
      document
        .querySelectorAll<HTMLElement>(".velocity-skew")
        .forEach((node) => node.style.setProperty("--scroll-velocity", value));
    };

    const onScroll = ({ velocity }: { velocity: number }) => {
      // Clamp hard — an unbounded velocity would shear the page apart on a
      // trackpad fling. Two decimals is finer than a 1.2deg skew can show.
      const clamped = Math.max(-1, Math.min(1, velocity / 45));
      setVelocity(clamped.toFixed(2));

      // Only touch the class on the transition. Re-adding it every frame
      // still counts as an attribute write: it re-ran style invalidation and
      // woke the modal MutationObserver below on every single scroll frame.
      if (!scrolling) {
        scrolling = true;
        root.classList.add("is-scrolling");
      }
      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        scrolling = false;
        root.classList.remove("is-scrolling");
        setVelocity("0");
      }, 140);
    };

    lenis.on("scroll", onScroll);

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    // Anchor links (#booking, /#about…) should ease rather than jump.
    //
    // Both forms are matched: bare `#about` and root-relative `/#about`. The
    // latter is what nav links use so they also work from /privacy — there the
    // target is absent from the DOM, we bail without preventDefault, and Next
    // performs a real navigation home instead. Interception only ever happens
    // when the section genuinely exists on the current page.
    const onAnchorClick = (event: MouseEvent) => {
      // Let modified clicks (new tab, download, middle-click) behave natively.
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const anchor = (event.target as HTMLElement | null)?.closest?.(
        'a[href^="#"], a[href^="/#"]',
      ) as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;

      const raw = anchor.getAttribute("href");
      if (!raw) return;

      const hash = raw.startsWith("/#") ? raw.slice(1) : raw;
      if (hash === "#") return;

      const target = document.querySelector(hash);
      if (!target) return; // cross-page link → let Next navigate

      event.preventDefault();
      // Keep the URL in sync so the section is linkable and Back works,
      // without the native jump that history.pushState avoids.
      window.history.pushState(null, "", hash);
      lenis.scrollTo(target as HTMLElement, {
        offset: -80,
        duration: 1.6,
        easing: (t: number) => 1 - Math.pow(1 - t, 4),
      });
    };

    document.addEventListener("click", onAnchorClick);

    // Modals lock background scrolling. `overflow: hidden` alone does not stop
    // Lenis, which drives scroll from its own rAF loop and would keep moving
    // the page behind an open dialog. The Modal toggles `.modal-open` on the
    // root element; mirror that into Lenis's own stop/start.
    let modalOpen = false;
    const modalObserver = new MutationObserver(() => {
      const open = root.classList.contains("modal-open");
      if (open === modalOpen) return;
      modalOpen = open;
      if (open) lenis.stop();
      else lenis.start();
    });
    modalObserver.observe(root, {
      attributes: true,
      attributeFilter: ["class"],
    });

    // Landing on /#booking from another route: Lenis holds scroll at 0 and
    // suppresses the browser's native hash jump, so the section must be
    // sought explicitly once the homepage has mounted and laid out.
    let landingFrame = 0;
    if (window.location.hash.length > 1) {
      landingFrame = requestAnimationFrame(() => {
        const target = document.querySelector(window.location.hash);
        if (target) {
          lenis.scrollTo(target as HTMLElement, { offset: -80, immediate: true });
        }
      });
    }

    return () => {
      document.removeEventListener("click", onAnchorClick);
      modalObserver.disconnect();
      if (landingFrame) cancelAnimationFrame(landingFrame);
      if (idleTimer) clearTimeout(idleTimer);
      cancelAnimationFrame(frame);
      lenis.destroy();
      root.classList.remove("is-scrolling");
      setVelocity("0");
    };
  }, [reducedMotion]);

  return <>{children}</>;
}
