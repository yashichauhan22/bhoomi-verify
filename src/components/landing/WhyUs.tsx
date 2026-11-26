import { cn } from "@/lib/utils";
import { DIFFERENTIATORS } from "./content";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { Spotlight } from "./Spotlight";

// Bento placement on large screens: one featured card (2×2) beside four compact ones.
const SPANS = ["lg:col-span-2 lg:row-span-2", "", "", "", ""];

export function WhyUs() {
  return (
    <section id="why-us" className="relative bg-secondary/50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Why choose us"
          title="Property due diligence, reimagined with AI."
          intro="Traditional checks mean visiting offices, chasing portals and reading stacks of paperwork. We bring the investigation together."
        />

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DIFFERENTIATORS.map((d, i) => {
            const featured = i === 0;
            return (
              <Reveal
                as="li"
                key={d.title}
                delay={(i % 4) * 80}
                from={featured ? "left" : "up"}
                className={cn("flex", featured && "sm:col-span-2", SPANS[i])}
              >
                <Spotlight
                  className={cn(
                    "group/photo group flex w-full flex-col overflow-hidden rounded-2xl border transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-1",
                    featured
                      ? "border-transparent bg-forest text-on-forest shadow-lift"
                      : "border-border bg-paper p-7 shadow-card hover:border-primary/25 hover:shadow-lift",
                  )}
                >
                  {featured ? (
                    <>
                      <Photo
                        image="villa"
                        ratio="aspect-[16/10] lg:aspect-auto lg:min-h-[17rem] lg:flex-1"
                        className="bg-primary-deep"
                      >
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary-deep via-primary-deep/10 to-transparent" />
                      </Photo>
                      <div className="relative -mt-14 p-7 pt-0 sm:p-9 sm:pt-0">
                        <span className="grid size-11 place-items-center rounded-xl bg-terracotta text-primary-foreground transition-transform duration-300 group-hover:-rotate-6">
                          <d.icon className="size-5" />
                        </span>
                        <h3 className="font-display mt-6 text-3xl font-medium text-on-forest sm:text-4xl">
                          {d.title}
                        </h3>
                        <p className="mt-2.5 max-w-md leading-relaxed text-on-forest-muted">
                          {d.body}
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <span className="relative grid size-11 place-items-center rounded-xl bg-accent text-primary transition-[transform,background-color,color] duration-300 group-hover:-rotate-6 group-hover:bg-primary group-hover:text-primary-foreground">
                        <d.icon className="size-5" />
                      </span>
                      <div className="relative mt-6">
                        <h3 className="font-display text-xl font-medium text-foreground">
                          {d.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                          {d.body}
                        </p>
                      </div>
                    </>
                  )}
                </Spotlight>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
