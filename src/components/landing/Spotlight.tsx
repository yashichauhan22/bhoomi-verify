import type { ElementType, PointerEvent, ReactNode } from "react";

import { cn } from "@/lib/utils";

type SpotlightProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
};

/** Soft highlight that follows the cursor across a card. Pointer-only; touch users never see it. */
export function Spotlight({ children, className, as: Tag = "div" }: SpotlightProps) {
  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };
  return (
    <Tag onPointerMove={onMove} className={cn("spotlight", className)}>
      {children}
    </Tag>
  );
}
