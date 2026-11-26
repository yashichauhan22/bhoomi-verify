import {
  BadgeCheck,
  CheckCircle2,
  FileSearch,
  Gavel,
  KeyRound,
  LandPlot,
  ShieldCheck,
  Stamp,
} from "lucide-react";

import { cn } from "@/lib/utils";
import type { MediaKey } from "./media";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SpotlightCard } from "./SpotlightCard";

type FeatureItem = {
  icon: typeof KeyRound;
  title: string;
  category: string;
  desc: string;
  stat: string;
  statLabel: string;
  tone: string;
  image: MediaKey;
  accentPill: string;
};

const FEATURES: FeatureItem[] = [
  {
    icon: KeyRound,
    title: "30-Year Title Chain Continuity",
    category: "Ownership History",
    desc: "Traces consecutive registered sale deeds from sovereign land grant to current seller, identifying broken links or unauthorized power-of-attorney sales.",
    stat: "30 Yrs",
    statLabel: "Continuous Chain",
    tone: "text-risk-low",
    image: "documents",
    accentPill: "bg-primary/10 text-primary border-primary/20",
  },
  {
    icon: LandPlot,
    title: "Land Cadastre & RTC Mutation",
    category: "Bhoomi & Bhulekh",
    desc: "Cross-checks Tehsildar mutation entries, survey & khasra boundaries, and land classification against physical GPS plot coordinates.",
    stat: "100%",
    statLabel: "Boundary Match",
    tone: "text-terracotta",
    image: "land",
    accentPill: "bg-terracotta/10 text-terracotta border-terracotta/25",
  },
  {
    icon: Stamp,
    title: "Encumbrance & Mortgage Audit",
    category: "SRO & CERSAI",
    desc: "Scans SRO Form-15 register and central bank registries to ensure developer or previous owner bank charges are fully satisfied before token advance.",
    stat: "Form 15",
    statLabel: "Encumbrance Audit",
    tone: "text-risk-moderate",
    image: "encumbranceAudit",
    accentPill: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20",
  },
  {
    icon: Gavel,
    title: "Court Litigation Radar Scan",
    category: "e-Courts CIS 3.0",
    desc: "Searches High Court and District Court civil dockets for stay orders, coparcener dispute suits, or lis pendens affecting the property parcel.",
    stat: "Zero",
    statLabel: "Lis Pendens",
    tone: "text-risk-low",
    image: "courtLitigation",
    accentPill: "bg-primary/10 text-primary border-primary/20",
  },
  {
    icon: BadgeCheck,
    title: "RERA & Sanction Compliance",
    category: "Regulatory Approvals",
    desc: "Validates project RERA registration, developer 70% escrow compliance, sanctioned floor layout plans, and valid Occupancy Certificates (OC).",
    stat: "Sanctioned",
    statLabel: "Layout & OC",
    tone: "text-terracotta",
    image: "blueprint",
    accentPill: "bg-terracotta/10 text-terracotta border-terracotta/25",
  },
  {
    icon: ShieldCheck,
    title: "Evidence-Backed Report Dossier",
    category: "Legal Reliability",
    desc: "Every finding references registered deed document numbers, CNR court docket codes, and government portal timestamps with zero broker bias.",
    stat: "Evidence",
    statLabel: "100% Grounded",
    tone: "text-risk-low",
    image: "reportDossier",
    accentPill: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20",
  },
];

export function DueDiligenceFeatures() {
  return (
    <section id="features" className="relative scroll-mt-20 overflow-hidden bg-paper py-16 sm:py-24">
      {/* Subtle background glow */}
      <div className="pointer-events-none absolute -top-40 right-10 size-[32rem] rounded-full bg-primary/5 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 left-10 size-[28rem] rounded-full bg-terracotta/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          align="center"
          eyebrow="Key Due Diligence Features"
          title={
            <>
              Six Critical Checks.{" "}
              <em className="font-normal text-primary italic">Zero Unpleasant Surprises.</em>
            </>
          }
          intro="Comprehensive legal, revenue, and structural checks grounded in authentic public records."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={idx * 60} from="up">
                <SpotlightCard className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border bg-paper p-5 sm:p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-card">
                  <div>
                    {/* Real Property Photo Header */}
                    <div className="relative mb-5 overflow-hidden rounded-2xl border border-border/80 shadow-xs">
                      <Photo
                        image={item.image}
                        ratio="aspect-[16/10]"
                        className="w-full transition-transform duration-500 group-hover:scale-105"
                        zoom
                      />
                      <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-paper/90 backdrop-blur-md px-2.5 py-1 text-[10px] font-mono font-semibold text-foreground border border-border shadow-xs">
                        <span className="size-1.5 rounded-full bg-primary" />
                        {item.category}
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="grid size-9 place-items-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon className="size-4.5" />
                      </span>
                      <span className={cn("rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold border", item.accentPill)}>
                        {item.statLabel}
                      </span>
                    </div>

                    <h3 className="font-display mt-3.5 text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-3.5">
                    <span className="font-mono text-[11px] text-muted-foreground">
                      Registry Metric:
                    </span>
                    <span className={cn("font-mono text-xs font-bold", item.tone)}>
                      {item.stat}
                    </span>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
