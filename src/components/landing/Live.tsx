import type { ElementType, ReactNode } from "react";

import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

type LiveProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  threshold?: number;
};

/** Adds `is-live` once the element scrolls into view, which switches on CSS animations inside it. */
export function Live({ children, className, as: Tag = "div", threshold = 0.25 }: LiveProps) {
  const [ref, inView] = useInView<HTMLElement>({ threshold });
  return (
    <Tag ref={ref} className={cn(className, inView && "is-live")}>
      {children}
    </Tag>
  );
}
