import { useEffect, useLayoutEffect, useState } from "react";

import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

type CountUpProps = {
  to: number;
  duration?: number;
  className?: string;
};

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Counts from 0 to `to` the first time it scrolls into view. Server markup and reduced-motion
 * visitors get the final number straight away, so nothing depends on the animation running.
 */
export function CountUp({ to, duration = 1400, className }: CountUpProps) {
  const [ref, inView] = useInView<HTMLSpanElement>({ threshold: 0.5 });
  const reduced = useReducedMotion();
  const [value, setValue] = useState(to);

  // Reset to zero before first paint so there is no flash of the final number.
  useLayoutEffect(() => {
    if (!reduced) setValue(0);
  }, [reduced]);

  useEffect(() => {
    if (!inView || reduced) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      setValue(Math.round(easeOut(t) * to));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduced, to, duration]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
