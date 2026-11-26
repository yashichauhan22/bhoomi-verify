import { ArrowRight, FileCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { BRAND } from "@/lib/brand";
import { Reveal } from "./Reveal";
import { Skyline } from "./Skyline";

type FinalCtaProps = {
  onOpenReport?: () => void;
};

export function FinalCta({ onOpenReport }: FinalCtaProps) {
  return (
    <section id="get-started" className="px-3 py-8 sm:px-6 sm:py-12">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-forest px-6 pt-16 pb-36 text-center sm:px-12 sm:pt-20 sm:pb-48">
        <div className="pointer-events-none absolute inset-0 bg-survey-grid-dark [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
        <div className="pointer-events-none absolute -top-24 left-1/2 size-[26rem] -translate-x-1/2 rounded-full bg-terracotta/20 blur-3xl animate-float" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 sm:h-44">
          <Skyline tone="dark" gated className="h-full" />
        </div>
        <div className="relative mx-auto max-w-2xl">
          <Reveal>
            <p className="eyebrow text-on-forest-muted">{BRAND.tagline}</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="font-display mt-5 text-balance text-3xl leading-tight font-medium text-on-forest sm:text-5xl">
              Verify Before You Invest.{" "}
              <em className="font-normal text-terracotta-soft italic">Zero Hidden Surprises.</em>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mx-auto mt-4 max-w-lg text-pretty text-base text-on-forest-muted">
              Get an instant legal, ownership, and registry audit across 27 government portals with Officer Alok.
            </p>
          </Reveal>
          <Reveal
            delay={240}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Button asChild variant="ivory" size="lg">
              <a href="#search">
                Start Property Search <ArrowRight className="size-4" />
              </a>
            </Button>
            {onOpenReport && (
              <Button
                type="button"
                variant="forest-outline"
                size="lg"
                onClick={onOpenReport}
                className="cursor-pointer"
              >
                <FileCheck className="size-4" />
                Explore Sample Dossier
              </Button>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
