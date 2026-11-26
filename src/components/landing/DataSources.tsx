import {
  AlertCircle,
  Building,
  CheckCircle2,
  Database,
  FileSearch,
  FileSpreadsheet,
  Gavel,
  LandPlot,
  Layers,
  MapPin,
  Scale,
  Shield,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { BRAND } from "@/lib/brand";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const SOURCES = [
  {
    icon: Building,
    name: "Sub-Registrar Offices (SRO)",
    category: "Deeds & Encumbrance",
    coverage: "Pan-India Digitised SROs",
    items: ["Registered Sale Deeds", "Mortgages & Charges", "Encumbrance (EC Form 15/16)", "Release & Partition"],
  },
  {
    icon: LandPlot,
    name: "State Land Revenue Portals",
    category: "Ownership & Cadastre",
    coverage: "Bhoomi, Bhulekh, Dharani, AnyROR, Meebhoomi",
    items: ["RTC / Jamabandi / 7/12", "Mutation Register Extracts", "Village Map Boundary Sheets", "Khasra / Khatauni"],
  },
  {
    icon: ShieldCheck,
    name: "RERA Regulatory Portals",
    category: "Project & Compliance",
    coverage: "State RERA Authorities",
    items: ["Project Approval Orders", "Promoter Disclosures", "Bank Escrow Details", "Quarterly Progress Filings"],
  },
  {
    icon: Gavel,
    name: "e-Courts & Case Registries",
    category: "Litigation & Disputes",
    coverage: "District Courts, High Courts, NCLT, DRT",
    items: ["Civil Suits & Lis Pendens", "Injunctions & Stay Orders", "Debt Recovery Disputes", "Title Invalidation Claims"],
  },
];

const LIMITATIONS = [
  {
    title: "Handwritten Historical Deeds",
    body: "Pre-digitisation deeds (prior to 1990) often feature regional cursive scripts (e.g. Modi, Persianized Urdu, archaic Kannada) where automated OCR confidence drops and expert legal palaeography is advised.",
  },
  {
    title: "Inter-Departmental Sync Delays",
    body: "In several states, a 30 to 90-day administrative gap can exist between deed registration at the SRO and subsequent revenue mutation entry in the village Jamabandi.",
  },
  {
    title: "Non-Digitised Rural Jurisdictions",
    body: "While metropolitan and Tier-1 urban land records are extensively digitised, certain rural gram panchayat lands remain tied to physical village registers.",
  },
];

export function DataSources() {
  return (
    <section id="transparency" className="relative scroll-mt-20 py-24 sm:py-32 bg-background border-t border-border">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          align="center"
          eyebrow="Data Sources &amp; Transparency"
          title="Trust Through Transparency. How We Verify."
          intro="We do not make unsupported claims or pretend that automated screening replaces qualified legal counsel. Here is an honest breakdown of our data sources, verification methodology, and operational boundaries."
        />

        {/* 1. Official Data Sources Grid */}
        <div className="mt-16">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="eyebrow text-muted-foreground">Primary Data Feeds</p>
              <h3 className="font-display text-2xl font-medium text-foreground">
                Public Records &amp; State Registries Investigated
              </h3>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-xs text-primary font-semibold">
              <Database className="size-3.5" /> 27 State &amp; Central Portals
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SOURCES.map((src, i) => {
              const Icon = src.icon;
              return (
                <Reveal key={src.name} delay={i * 90} className="flex">
                  <div className="flex flex-1 flex-col rounded-2xl border border-border bg-paper p-5 shadow-card hover:shadow-lift transition-all">
                    <div className="flex items-center justify-between">
                      <span className="grid size-10 place-items-center rounded-xl bg-secondary text-primary">
                        <Icon className="size-5" />
                      </span>
                      <span className="font-mono text-[10px] text-muted-foreground uppercase">
                        {src.category}
                      </span>
                    </div>

                    <h4 className="font-display mt-4 text-base font-semibold text-foreground">
                      {src.name}
                    </h4>
                    <p className="font-mono text-[11px] text-terracotta mt-0.5">{src.coverage}</p>

                    <ul className="mt-4 space-y-1.5 text-xs text-muted-foreground border-t border-border/70 pt-3">
                      {src.items.map((it) => (
                        <li key={it} className="flex items-center gap-1.5">
                          <CheckCircle2 className="size-3 text-risk-low shrink-0" />
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* 2. Verification Methodology vs. Realistic Limitations */}
        <div className="mt-16 grid gap-8 lg:grid-cols-2 items-start">
          {/* Methodology */}
          <Reveal from="left">
            <div className="rounded-3xl border border-border bg-paper p-6 sm:p-8 shadow-card">
              <span className="eyebrow text-primary">Rigorous Verification Engine</span>
              <h3 className="font-display mt-2 text-2xl font-medium text-foreground">
                Multi-Source Cross-Verification Methodology
              </h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                Single-source checks leave buyers vulnerable. A promoter may hold an active RERA number while an unreleased mortgage exists at the Sub-Registrar, or a seller’s name may match a deed while the Revenue RTC lists an adverse claimant.
              </p>

              <div className="mt-6 space-y-4 text-xs">
                <div className="flex gap-3">
                  <span className="grid size-6 place-items-center rounded-full bg-risk-low-soft text-risk-low font-bold shrink-0">
                    1
                  </span>
                  <div>
                    <strong className="text-foreground">Triangulated Identity Matching:</strong>
                    <p className="text-muted-foreground mt-0.5">
                      Correlates deed schedule particulars against cadastral survey geometry and municipal property tax GIS polygons.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <span className="grid size-6 place-items-center rounded-full bg-risk-low-soft text-risk-low font-bold shrink-0">
                    2
                  </span>
                  <div>
                    <strong className="text-foreground">OCR Semantic Discrepancy Parsing:</strong>
                    <p className="text-muted-foreground mt-0.5">
                      Flags orthographic variations in party parentage, consideration clauses, boundary dimension mismatch, and unverified mutation entries.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <span className="grid size-6 place-items-center rounded-full bg-risk-low-soft text-risk-low font-bold shrink-0">
                    3
                  </span>
                  <div>
                    <strong className="text-foreground">Explicit Evidence Citations:</strong>
                    <p className="text-muted-foreground mt-0.5">
                      Every finding references specific document IDs (e.g. E-01, E-11) and volume/page numbers so findings can be independently inspected.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Known Operational Limitations */}
          <Reveal from="right">
            <div className="rounded-3xl border border-border bg-paper p-6 sm:p-8 shadow-card">
              <span className="eyebrow text-terracotta">Honest Boundaries</span>
              <h3 className="font-display mt-2 text-2xl font-medium text-foreground">
                Potential Limitations of Automated Due Diligence
              </h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                Automated extraction accelerates investigation by 10x, but technology has inherent constraints when dealing with complex historical land records:
              </p>

              <div className="mt-6 space-y-3.5">
                {LIMITATIONS.map((lim) => (
                  <div key={lim.title} className="p-3.5 rounded-xl border border-border bg-secondary/40">
                    <h5 className="font-semibold text-xs text-foreground flex items-center gap-1.5">
                      <AlertCircle className="size-3.5 text-terracotta" />
                      {lim.title}
                    </h5>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{lim.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* 3. Preliminary Risk Indicator vs Legal Opinion Callout */}
        <div className="mt-12 rounded-3xl border border-primary/30 bg-primary/5 p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground">
              <Scale className="size-6" />
            </span>
            <div>
              <h4 className="font-display text-lg font-medium text-foreground">
                Preliminary Risk Indicators vs. Formal Legal Verification
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {BRAND.name} serves as an intelligence gathering and due diligence accelerator. Our findings categorize risks and surface discrepancies across digitized archives to protect you from obvious pitfalls. However, automated indicators do not constitute a legal opinion or guarantee clear title. We strongly advocate that every property buyer presents our evidence dossier to a qualified advocate for final title search examination with original title deeds before funds transfer.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
