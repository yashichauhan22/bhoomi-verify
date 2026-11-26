import type { CSSProperties } from "react";

import { STEPS } from "./content";
import { Live } from "./Live";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="How it works"
          title="From property details to complete due diligence."
          intro="Four steps between a property address and a clear, evidence-referenced view of its legal and regulatory standing."
        />

        <Live
          as="ol"
          threshold={0.2}
          className="relative mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-5"
        >
          {/* connector line on large screens: draws left to right as the section arrives */}
          <span
            className="draw-x pointer-events-none absolute top-[2.35rem] right-[12.5%] left-[12.5%] hidden h-px bg-gradient-to-r from-sage via-primary to-terracotta lg:block"
            aria-hidden
          />
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 110} className="relative">
              <div
                className="pop-in relative z-10 mx-auto flex size-[4.7rem] items-center justify-center rounded-full border border-border bg-paper shadow-card"
                style={{ "--i": i * 1.2 } as CSSProperties}
              >
                <span className="grid size-14 place-items-center rounded-full bg-primary text-primary-foreground">
                  <s.icon className="size-6" />
                </span>
                <span className="absolute -top-1 -right-1 grid size-7 place-items-center rounded-full bg-terracotta font-mono text-xs text-primary-foreground">
                  {i + 1}
                </span>
              </div>
              <div className="group/photo mt-6 flex h-[calc(100%-6.2rem)] flex-col overflow-hidden rounded-2xl border border-border bg-paper shadow-card transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lift">
                <Photo image={s.image} ratio="aspect-[16/10]" />
                <div className="flex flex-1 flex-col p-6 text-center">
                  <h3 className="font-display text-xl font-medium text-foreground">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                  <div className="mt-auto pt-5">
                    <p className="border-t border-dashed border-border pt-4 font-mono text-[11px] tracking-wide text-primary">
                      {s.meta}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </Live>
      </div>
    </section>
  );
}
