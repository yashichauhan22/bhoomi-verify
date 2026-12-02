import {
  FileSearch,
  Network,
  GitCompareArrows,
  FileCheck2,
  ArrowRight,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { BorderBeam } from "./BorderBeam";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const STEPS = [
  {
    step: "01",
    icon: FileSearch,
    title: "Enter Property Details",
    desc: "Search by society or project name, state RERA registration ID, survey number, or street address.",
    badge: "Instant Lookup",
    stepColor: "bg-primary text-primary-foreground",
    accentTone: "text-primary",
    badgePill: "bg-primary/10 text-primary border-primary/20",
    gradientRing: "from-primary/20 to-transparent",
  },
  {
    step: "02",
    icon: Network,
    title: "Cross-Query 27 Registries",
    desc: "Autonomous agents scan SRO deed registers, Bhoomi or Bhulekh land mutations, and e-Courts dockets in real time.",
    badge: "Real-Time Sync",
    stepColor: "bg-terracotta text-white",
    accentTone: "text-terracotta",
    badgePill: "bg-terracotta/10 text-terracotta border-terracotta/25",
    gradientRing: "from-terracotta/20 to-transparent",
  },
  {
    step: "03",
    icon: GitCompareArrows,
    title: "Detect Risks & Liens",
    desc: "Algorithms catch broken title chains, undisclosed bank mortgages, boundary mismatches, and pending stay orders.",
    badge: "Risk Analysis",
    stepColor: "bg-amber-600 text-white",
    accentTone: "text-amber-700 dark:text-amber-400",
    badgePill: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20",
    gradientRing: "from-amber-500/20 to-transparent",
  },
  {
    step: "04",
    icon: FileCheck2,
    title: "Download Verified Dossier",
    desc: "Receive a court-ready due diligence report citing registered document numbers and direct government portal links.",
    badge: "Evidence-Backed",
    stepColor: "bg-emerald-600 text-white",
    accentTone: "text-emerald-700 dark:text-emerald-400",
    badgePill: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20",
    gradientRing: "from-emerald-500/20 to-transparent",
  },
];

export function Workflow() {
  return (
    <section id="workflow" className="relative scroll-mt-20 overflow-hidden bg-secondary/35 py-14 sm:py-20 border-y border-border">
      {/* Decorative colored glow orbs */}
      <div className="pointer-events-none absolute -top-32 left-1/4 size-[26rem] rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 right-1/4 size-[26rem] rounded-full bg-terracotta/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          align="center"
          eyebrow="How It Works"
          title={
            <>
              Four automated steps.{" "}
              <em className="font-normal text-primary italic">Complete legal clarity.</em>
            </>
          }
          intro="Go from a simple property search to a court-ready legal dossier in minutes."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.step} delay={idx * 80} from="up">
                <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border bg-paper p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-lift">
                  <BorderBeam
                    size={220}
                    duration={10}
                    delay={idx * 2.5}
                    colorFrom="oklch(0.38 0.07 145)"
                    colorTo="oklch(0.6 0.125 42)"
                  />

                  <div>
                    {/* Header: Step Number Pill + Badge */}
                    <div className="flex items-center justify-between">
                      <span className={cn("font-mono text-xs font-bold px-2.5 py-1 rounded-full shadow-xs", item.stepColor)}>
                        STEP {item.step}
                      </span>
                      <span className={cn("text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full border", item.badgePill)}>
                        {item.badge}
                      </span>
                    </div>

                    {/* Step Icon */}
                    <div className={cn("mt-6 grid size-12 place-items-center rounded-2xl bg-secondary/70 transition-transform duration-300 group-hover:scale-110", item.accentTone)}>
                      <Icon className="size-5.5" />
                    </div>

                    <h3 className="font-display mt-5 text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-3.5 border-t border-border/60 flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                    <span>Audit Pipeline</span>
                    <span className={cn("font-semibold flex items-center gap-1", item.accentTone)}>
                      Stage {idx + 1}/4 <ArrowRight className="size-3" />
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
