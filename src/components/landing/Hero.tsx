import type { CSSProperties } from "react";
import { ArrowDown, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useScrollVar } from "@/hooks/use-scroll-var";
import { BRAND } from "@/lib/brand";
import { CountUp } from "./CountUp";
import { HeroVisual } from "./HeroVisual";
import { Reveal } from "./Reveal";
import { Skyline } from "./Skyline";

// Facts about how the platform investigates
const STATS = [
  { value: 9, label: "Specialised AI agents" },
  { value: 27, label: "State registries synced" },
  { value: 4, label: "Verification pipeline steps" },
] as const;

type Word = { text: string; em?: boolean };

const HEADLINE: Word[] = [
  { text: "Before" },
  { text: "you" },
  { text: "buy" },
  { text: "a" },
  { text: "property," },
  { text: "know", em: true },
  { text: "everything", em: true },
  { text: "about" },
  { text: "it." },
];

type HeroProps = {
  onOpenReport?: () => void;
};

export function Hero({ onOpenReport }: HeroProps) {
  const ref = useScrollVar<HTMLElement>();

  return (
    <section
      ref={ref}
      id="top"
      className="relative overflow-hidden bg-hero pt-28 pb-36 sm:pt-36 sm:pb-44 lg:pb-48"
    >
      <div className="pointer-events-none absolute inset-0 bg-survey-grid [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_70%)]" />
      {/* Warm ambient atmospheric color washes */}
      <div className="pointer-events-none absolute -top-24 right-1/4 size-[32rem] rounded-full bg-primary/15 blur-3xl" />
      <div className="pointer-events-none absolute top-36 left-4 size-[26rem] rounded-full bg-terracotta/15 blur-3xl" />

      {/* Skyline rises behind the content and drifts as you scroll */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 sm:h-56 lg:h-64">
        <Skyline parallax className="h-full" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
        <div>
          <Reveal from="blur">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-paper/80 px-4 py-1.5 text-xs text-muted-foreground backdrop-blur-sm shadow-xs">
              <span className="relative flex size-2">
                <span className="animate-pulse-ring absolute inset-0 rounded-full bg-terracotta" />
                <span className="relative size-2 rounded-full bg-terracotta" />
              </span>
              <span className="font-medium text-foreground">{BRAND.name}</span>
              <span className="text-border">|</span>
              <span>Autonomous Property Due Diligence Platform</span>
            </div>
          </Reveal>

          <h1 className="font-display mt-6 text-balance text-5xl leading-[1.06] font-medium tracking-tight text-foreground sm:text-6xl xl:text-7xl">
            {HEADLINE.map((w, i) => (
              <span key={w.text}>
                <span className="word-mask">
                  <span
                    className={w.em ? "word font-normal text-primary italic" : "word"}
                    style={{ "--i": i } as CSSProperties}
                  >
                    {w.text}
                  </span>
                </span>
                {i < HEADLINE.length - 1 ? " " : null}
              </span>
            ))}
          </h1>

          <Reveal delay={350}>
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Investigate registered ownership records, land mutation papers, court dockets, RERA compliance, and municipal approvals before signing or transferring funds.
            </p>
          </Reveal>

          <Reveal delay={450} className="mt-8 flex flex-col gap-3.5 sm:flex-row">
            <Button asChild variant="hero" size="xl">
              <a href="#search" className="gap-2">
                Start Property Investigation <ArrowRight className="size-4" />
              </a>
            </Button>
            {onOpenReport && (
              <Button
                type="button"
                variant="quiet"
                size="xl"
                onClick={onOpenReport}
                className="gap-2 cursor-pointer"
              >
                Explore Sample Report <ArrowDown className="size-4" />
              </Button>
            )}
          </Reveal>

          {/* Trust Guarantees */}
          <Reveal
            delay={550}
            className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground"
          >
            <span className="flex items-center gap-1.5 font-medium text-foreground/90">
              <CheckCircle2 className="size-3.5 text-risk-low" /> 100% Public Record Grounding
            </span>
            <span className="flex items-center gap-1.5 font-medium text-foreground/90">
              <CheckCircle2 className="size-3.5 text-risk-low" /> e-Courts &amp; RERA Synchronised
            </span>
            <span className="flex items-center gap-1.5 font-medium text-foreground/90">
              <ShieldCheck className="size-3.5 text-primary" /> Independent &amp; Zero Broker Bias
            </span>
          </Reveal>

          <Reveal delay={650} className="mt-10">
            <dl className="grid max-w-lg grid-cols-3 gap-4 border-t border-border pt-6 sm:gap-8">
              {STATS.map((s) => (
                <div key={s.label} className="flex flex-col-reverse gap-1.5">
                  <dt className="text-xs leading-snug text-muted-foreground sm:text-sm">
                    {s.label}
                  </dt>
                  <dd className="font-display text-4xl font-medium text-primary sm:text-5xl">
                    <CountUp to={s.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal from="right" delay={300} className="lg:pl-6">
          <HeroVisual />
        </Reveal>
      </div>
    </section>
  );
}
