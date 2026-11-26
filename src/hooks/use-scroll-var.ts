import { useEffect, useRef } from "react";

import { useReducedMotion } from "./use-reduced-motion";

/**
 * Writes `--sy` (pixels scrolled past the element's top edge, clamped to its height) onto the
 * element so CSS can drive parallax with `calc(var(--sy) * 0.05px)`. It only listens while the
 * element is near the viewport and is skipped entirely for reduced-motion visitors.
 */
export function useScrollVar<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;

    let frame = 0;
    let listening = false;

    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const past = Math.min(Math.max(-rect.top, 0), rect.height);
      el.style.setProperty("--sy", past.toFixed(1));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = !!entry?.isIntersecting;
        if (visible && !listening) {
          window.addEventListener("scroll", onScroll, { passive: true });
          listening = true;
          update();
        } else if (!visible && listening) {
          window.removeEventListener("scroll", onScroll);
          listening = false;
        }
      },
      { rootMargin: "100px 0px" },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduced]);

  return ref;
}
