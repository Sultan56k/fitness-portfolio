export function isWebGLAvailable(): boolean {
  if (typeof window === "undefined") return false;

  try {
    const canvas = document.createElement("canvas");
    return !!(
      canvas.getContext("webgl2") ??
      canvas.getContext("webgl") ??
      canvas.getContext("experimental-webgl")
    );
  } catch {
    return false;
  }
}

export function getDevicePixelRatio(max: number): number {
  if (typeof window === "undefined") return 1;
  return Math.min(window.devicePixelRatio, max);
}

/**
 * Whether this device should be given the full 3D hero at all.
 *
 * The scene is ~950KB of JavaScript (three.js, react-three-fiber, drei) plus
 * a continuous GPU render loop. On a low-end phone that is seconds of parse
 * time and a hot, stuttering page — a worse first impression than the static
 * fallback, which mirrors the same composition. Visitors who have asked their
 * browser to save data get the fallback too.
 *
 * `deviceMemory` and `connection` are Chromium-only; where they are missing
 * the check simply passes, so Safari and Firefox keep the full scene.
 */
export function isCapableOfHeroScene(): boolean {
  if (typeof navigator === "undefined") return false;

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean; effectiveType?: string };
  };

  if (nav.connection?.saveData) return false;
  if (nav.connection?.effectiveType && /(^|-)2g$/.test(nav.connection.effectiveType)) {
    return false;
  }
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory < 4) return false;
  if (nav.hardwareConcurrency && nav.hardwareConcurrency < 4) return false;

  return true;
}

/**
 * Runs `callback` once the page has finished loading and the main thread is
 * idle. Returns a cancel function.
 *
 * Used to hold back heavy, purely decorative work (the 3D hero) until the
 * real content — text, images, hydration — has had the network and CPU to
 * itself. `timeout` caps the wait so the scene still arrives on a page that
 * never goes fully idle.
 */
export function whenIdleAfterLoad(callback: () => void, timeout = 2500): () => void {
  let idleHandle: number | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let cancelled = false;

  const schedule = () => {
    if (cancelled) return;
    if ("requestIdleCallback" in window) {
      idleHandle = window.requestIdleCallback(() => callback(), { timeout });
    } else {
      timer = setTimeout(callback, 200);
    }
  };

  if (document.readyState === "complete") {
    schedule();
  } else {
    window.addEventListener("load", schedule, { once: true });
  }

  return () => {
    cancelled = true;
    window.removeEventListener("load", schedule);
    if (idleHandle !== undefined && "cancelIdleCallback" in window) {
      window.cancelIdleCallback(idleHandle);
    }
    if (timer) clearTimeout(timer);
  };
}
