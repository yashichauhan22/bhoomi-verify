import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "light",
  className,
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <p
        className={cn(
          "eyebrow inline-flex items-center gap-2",
          dark ? "text-on-forest-muted" : "text-terracotta",
        )}
      >
        <span className={cn("rule-draw h-px w-6", dark ? "bg-on-forest-muted" : "bg-terracotta")} />
        {eyebrow}
      </p>
      <h2
        className={cn(
          "font-display mt-5 text-balance text-4xl leading-[1.05] font-medium sm:text-5xl",
          dark ? "text-on-forest" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={cn(
            "mt-5 text-pretty text-lg leading-relaxed",
            dark ? "text-on-forest-muted" : "text-muted-foreground",
          )}
        >
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}
