import { useState, type CSSProperties } from "react";
import {
  AlertTriangle,
  Building,
  Check,
  FileCheck2,
  FileWarning,
  Gavel,
  Landmark,
  Scale,
  ShieldAlert,
  Stamp,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Live } from "./Live";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const DISCREPANCIES = [
  {
    id: "oc",
    pinLabel: "Occupancy Certificate (OC)",
    x: "46%",
    y: "26%",
    icon: Scale,
    claim: "Builder claims 100% completed society ready for registry",
    record: "Partial OC only; Top 4 floors lack fire clearance & structural completion",
    impact: "High Risk · Possession without valid OC leads to unauthorized status and sealing",
  },
  {
    id: "mortgage",
    pinLabel: "Bank Mortgage Charge",
    x: "24%",
    y: "58%",
    icon: Stamp,
    claim: "Clear title with zero financial loans or encumbrances",
    record: "Consortium loan registered with SBI; developer defaulted on ₹45 Cr tranche",
    impact: "High Risk · Bank holds first equitable charge on land; flats cannot be sold unencumbered",
  },
  {
    id: "conveyance",
    pinLabel: "Common Area Conveyance",
    x: "74%",
    y: "48%",
    icon: FileWarning,
    claim: "Clubhouse and basement parking promised to RWA",
    record: "Developer retained title to club and open spaces; no deemed conveyance executed",
    impact: "Moderate Risk · Society residents face commercial exploitation of parking & amenities",
  },
  {
    id: "litigation",
    pinLabel: "Court Injunctions",
    x: "62%",
    y: "72%",
    icon: Gavel,
    claim: "Zero legal disputes or ongoing court cases",
    record: "Active NCDRC buyer suit and High Court status-quo injunction on tower expansion",
    impact: "High Risk · Ongoing lis pendens binds all subsequent purchasers to court outcome",
  },
];

const RISK_ANATOMY = [
  {
    category: "Title & Succession Hazards",
    icon: Scale,
    description: "Legal flaws that prevent clean transfer of freehold or leasehold ownership.",
    examples: [
      "Unregistered family settlements omitting minor coparceners",
      "Revenue mutation pending for over 5+ years post-registration",
      "Disputed Power of Attorney (POA) executed by deceased principals",
    ],
  },
  {
    category: "Financial Encumbrances",
    icon: Landmark,
    description: "Undischarged bank liens and mortgage charges binding the property parcel.",
    examples: [
      "Equitable mortgages registered on CERSAI but omitted on seller deeds",
      "Developer project loan charge on entire society layout land",
      "Unpaid municipal betterment charges and property tax arrears",
    ],
  },
  {
    category: "Regulatory & Zoning Breaches",
    icon: Building,
    description: "Deviations from sanctioned municipal masterplans and RERA mandates.",
    examples: [
      "Occupancy Certificate (OC) withheld due to unauthorized floor additions",
      "Agricultural land sold without official Section 143 / CLU conversion",
      "Environmental & Fire NOC expired or lapsed during construction",
    ],
  },
];

export function Problem() {
  const [activeDiscrepancy, setActiveDiscrepancy] = useState(DISCREPANCIES[0]!);

  return (
    <section id="problem" className="relative py-16 sm:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="The Property Due Diligence Gap"
          title={
            <>
              A society building may look complete.{" "}
              <span className="text-terracotta">Its paper trail may tell a different story.</span>
            </>
          }
          intro="Property records are scattered across land revenue departments, sub-registrar archives, court registries, municipal authorities and RERA portals. Buyers rarely see the unvarnished truth until it is too late."
        />

        {/* Asymmetrical Interactive Composition: Visual Investigation vs Reality Matrix */}
        <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_1fr] items-start">
          {/* Left: Real Society Photo with Interactive Pulse Pins */}
          <div>
            <Live threshold={0.3}>
              <figure className="group/photo relative overflow-hidden rounded-3xl border border-border bg-paper shadow-lift">
                <Photo image="residential" ratio="aspect-[4/3] sm:aspect-[16/11]">
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary-deep/40 via-transparent to-transparent" />
                  
                  {/* Interactive Pins */}
                  {DISCREPANCIES.map((d, i) => {
                    const isSelected = d.id === activeDiscrepancy.id;
                    const Icon = d.icon;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setActiveDiscrepancy(d)}
                        className="pin-drop absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform hover:scale-125 focus:outline-none"
                        style={{ left: d.x, top: d.y, "--i": i } as CSSProperties}
                        title={d.pinLabel}
                      >
                        <span
                          className={cn(
                            "relative grid size-10 place-items-center rounded-full border shadow-lift transition-all",
                            isSelected
                              ? "bg-terracotta text-primary-foreground border-paper scale-110 ring-4 ring-terracotta/30"
                              : "bg-paper/90 text-foreground border-border hover:bg-paper"
                          )}
                        >
                          {isSelected && (
                            <span className="animate-pulse-ring absolute inset-0 rounded-full border border-terracotta" />
                          )}
                          <Icon className="size-4" />
                          <span className="sr-only">{d.pinLabel}</span>
                        </span>
                      </button>
                    );
                  })}
                </Photo>

                <figcaption className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-xs text-muted-foreground border-t border-border bg-secondary/30">
                  <span className="flex items-center gap-1.5 font-medium text-foreground">
                    <span className="size-2 rounded-full bg-terracotta animate-pulse" />
                    Click any marker on the building to inspect the recorded legal gap.
                  </span>
                  <span className="font-mono text-[10px] text-primary font-semibold uppercase">
                    4 Recorded Vulnerabilities
                  </span>
                </figcaption>
              </figure>
            </Live>

            {/* Active Pin Detail Card */}
            <div className="mt-4 rounded-2xl border border-terracotta/30 bg-secondary/40 p-5">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-risk-high-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-risk-high">
                  <AlertTriangle className="size-3" /> {activeDiscrepancy.pinLabel}
                </span>
                <span className="text-xs text-muted-foreground font-mono">
                  Grounding: Sub-Registrar &amp; Municipal Files
                </span>
              </div>
              <p className="mt-2 text-xs font-semibold text-foreground">
                Impact: <span className="text-risk-high">{activeDiscrepancy.impact}</span>
              </p>
            </div>
          </div>

          {/* Right: What You Are Told vs What Records Reveal */}
          <div>
            <div className="overflow-hidden rounded-3xl border border-border bg-paper shadow-card">
              <div className="grid grid-cols-2 border-b border-border bg-secondary/70">
                <p className="eyebrow px-5 py-3.5 text-muted-foreground">What Buyers Are Told</p>
                <p className="eyebrow border-l border-border px-5 py-3.5 text-terracotta">
                  What Official Records Reveal
                </p>
              </div>

              {DISCREPANCIES.map((c) => {
                const isSelected = c.id === activeDiscrepancy.id;
                return (
                  <div
                    key={c.id}
                    onClick={() => setActiveDiscrepancy(c)}
                    className={cn(
                      "grid grid-cols-2 border-b border-border last:border-0 cursor-pointer transition-colors text-xs sm:text-sm",
                      isSelected ? "bg-secondary/40" : "hover:bg-secondary/20"
                    )}
                  >
                    <div className="flex items-start gap-2.5 px-5 py-4 text-foreground">
                      <Check className="mt-0.5 size-4 shrink-0 text-risk-low" />
                      <span className="leading-snug">{c.claim}</span>
                    </div>
                    <div className="flex items-start gap-2.5 border-l border-border bg-risk-high-soft/30 px-5 py-4 text-foreground">
                      <X className="mt-0.5 size-4 shrink-0 text-risk-high" />
                      <span className="leading-snug">{c.record}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="mt-3 text-xs text-muted-foreground text-center">
              Extracted from actual real estate dispute cases and RERA non-compliance dockets across major urban regions.
            </p>
          </div>
        </div>

        {/* Varied Section Composition: Due Diligence Risk Anatomy (Replaces repetitive 6 cards) */}
        <div className="mt-20 border-t border-border pt-16">
          <div className="max-w-3xl">
            <span className="eyebrow text-primary">Systematic Risk Anatomy</span>
            <h3 className="font-display mt-2 text-2xl sm:text-3xl font-medium text-foreground">
              Three Vectors of Property Transaction Vulnerability
            </h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Standard title search reports only check recent conveyance deeds. Bhoomi Verify's multi-agent system cross-verifies records across all three risk dimensions simultaneously.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {RISK_ANATOMY.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.category}
                  className="rounded-2xl border border-border bg-secondary/30 p-6 flex flex-col justify-between transition-all hover:bg-secondary/50 hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="grid size-10 place-items-center rounded-xl bg-paper text-primary shadow-xs">
                        <Icon className="size-5" />
                      </span>
                      <span className="font-mono text-xs text-muted-foreground font-semibold">
                        0{idx + 1}
                      </span>
                    </div>
                    <h4 className="font-display mt-4 text-lg font-semibold text-foreground">
                      {item.category}
                    </h4>
                    <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-border/80 pt-4 text-xs text-foreground/90">
                      {item.examples.map((ex) => (
                        <li key={ex} className="flex items-start gap-2">
                          <span className="mt-1 size-1.5 rounded-full bg-terracotta shrink-0" />
                          <span className="leading-snug">{ex}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
