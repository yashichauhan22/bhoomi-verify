import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Building,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Eye,
  FileCheck2,
  FileText,
  Filter,
  Gavel,
  Landmark,
  Scale,
  ShieldAlert,
  ShieldCheck,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { REAL_LITIGATION_CASES, type LitigationCase } from "./content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function LitigationDocket() {
  const [selectedCaseId, setSelectedCaseId] = useState<string>(REAL_LITIGATION_CASES[0]?.id || "");
  const [filterCourt, setFilterCourt] = useState<"all" | "delhi" | "allahabad">("all");

  const filteredCases = REAL_LITIGATION_CASES.filter((c) => {
    if (filterCourt === "all") return true;
    if (filterCourt === "delhi") return c.courtName.includes("Delhi");
    if (filterCourt === "allahabad") return c.courtName.includes("Allahabad");
    return true;
  });

  const selectedCase =
    filteredCases.find((c) => c.id === selectedCaseId) || filteredCases[0] || REAL_LITIGATION_CASES[0]!;

  return (
    <section id="docket" className="relative scroll-mt-20 py-24 sm:py-32 bg-secondary/30 border-t border-border">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="e-Courts Legal Docket"
          title="Litigation Intelligence & Court Injunction Radar"
          intro="Uncover active civil suits, commercial arbitrations, financial debt disputes and stay orders filed against promoters or property parcels across District Courts, High Courts, and Tribunals."
        />

        {/* Live Metrics Grid */}
        <Reveal className="mt-12">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            <div className="rounded-2xl border border-border bg-paper p-4 shadow-sm">
              <p className="font-mono text-[10px] text-muted-foreground uppercase">RERA Projects Tracked</p>
              <p className="font-display mt-1 text-2xl font-semibold text-primary">1,047</p>
              <p className="mt-0.5 text-xs text-muted-foreground">UP-RERA &amp; K-RERA Index</p>
            </div>
            <div className="rounded-2xl border border-border bg-paper p-4 shadow-sm">
              <p className="font-mono text-[10px] text-muted-foreground uppercase">Promoter Entities</p>
              <p className="font-display mt-1 text-2xl font-semibold text-foreground">420</p>
              <p className="mt-0.5 text-xs text-muted-foreground">Entity Resolution Engine</p>
            </div>
            <div className="rounded-2xl border border-border bg-paper p-4 shadow-sm">
              <p className="font-mono text-[10px] text-muted-foreground uppercase">Court Cases Indexed</p>
              <p className="font-display mt-1 text-2xl font-semibold text-terracotta">29</p>
              <p className="mt-0.5 text-xs text-muted-foreground">e-Courts High Court Live</p>
            </div>
            <div className="rounded-2xl border border-border bg-paper p-4 shadow-sm">
              <p className="font-mono text-[10px] text-muted-foreground uppercase">Judgment PDF Archive</p>
              <p className="font-display mt-1 text-2xl font-semibold text-risk-low">10</p>
              <p className="mt-0.5 text-xs text-muted-foreground">Full Order Text Extracted</p>
            </div>
          </div>
        </Reveal>

        {/* Filter Toolbar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
          <div className="flex items-center gap-1.5 p-1 rounded-xl border border-border bg-paper shadow-sm">
            <button
              type="button"
              onClick={() => setFilterCourt("all")}
              className={cn(
                "px-3 py-1.5 text-xs font-medium rounded-lg transition-all cursor-pointer",
                filterCourt === "all"
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              All Courts ({REAL_LITIGATION_CASES.length})
            </button>
            <button
              type="button"
              onClick={() => setFilterCourt("delhi")}
              className={cn(
                "px-3 py-1.5 text-xs font-medium rounded-lg transition-all cursor-pointer",
                filterCourt === "delhi"
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              High Court of Delhi (3)
            </button>
            <button
              type="button"
              onClick={() => setFilterCourt("allahabad")}
              className={cn(
                "px-3 py-1.5 text-xs font-medium rounded-lg transition-all cursor-pointer",
                filterCourt === "allahabad"
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              Allahabad High Court (1)
            </button>
          </div>

          <span className="font-mono text-xs text-muted-foreground">
            Synchronised with e-Courts CNR National Registry
          </span>
        </div>

        {/* Varied Composition: Two-Column Interactive Legal Intelligence Docket */}
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_1.3fr] items-start">
          {/* Left Column: Selectable Case Dossier Stream */}
          <div className="space-y-3">
            {filteredCases.map((c) => {
              const isSelected = c.id === selectedCase.id;
              const isConfirmed = c.matchStatus === "CONFIRMED_EXACT";
              return (
                <div
                  key={c.id}
                  onClick={() => setSelectedCaseId(c.id)}
                  className={cn(
                    "p-4 rounded-2xl border transition-all cursor-pointer text-left",
                    isSelected
                      ? "border-primary bg-paper shadow-lift ring-2 ring-primary/20"
                      : "border-border bg-paper/70 hover:bg-paper hover:border-primary/40 shadow-xs"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-primary bg-secondary px-2 py-0.5 rounded">
                      {c.cnr}
                    </span>
                    <span
                      className={cn(
                        "font-mono text-[10px] font-bold px-2 py-0.5 rounded-full uppercase",
                        isConfirmed ? "bg-risk-high-soft text-risk-high" : "bg-risk-moderate-soft text-risk-moderate"
                      )}
                    >
                      {isConfirmed ? "Confirmed Injunction" : "High Confidence"}
                    </span>
                  </div>

                  <h4 className="font-display mt-2 text-sm font-semibold text-foreground leading-snug">
                    {c.caseTitle}
                  </h4>

                  <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{c.courtName}</span>
                    <span className="font-mono text-[11px]">Order: {c.decisionDate}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Live Case Dossier Inspector Pane */}
          <div className="rounded-3xl border border-border bg-paper p-6 sm:p-8 shadow-card sticky top-24">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-risk-moderate-soft px-3 py-0.5 font-mono text-xs font-semibold text-risk-moderate">
                    <Gavel className="size-3.5" /> e-Courts Certified Docket
                  </span>
                  <span className="font-mono text-xs text-primary font-semibold">
                    {selectedCase.cnr}
                  </span>
                </div>
                <h3 className="font-display mt-2 text-xl font-semibold text-foreground">
                  {selectedCase.caseTitle}
                </h3>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {selectedCase.courtName} · {selectedCase.caseType || "Case"} / {selectedCase.caseYear || "2023"}
                </p>
              </div>

              <span className="font-mono text-xs bg-secondary px-2.5 py-1 rounded text-foreground">
                Date: {selectedCase.decisionDate}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-secondary/40 border border-border">
                <span className="font-mono text-[10px] text-muted-foreground uppercase font-semibold">
                  Petitioner / Appellant
                </span>
                <p className="font-semibold text-foreground mt-0.5 truncate">{selectedCase.petitioner}</p>
              </div>
              <div className="p-3 rounded-xl bg-secondary/40 border border-border">
                <span className="font-mono text-[10px] text-muted-foreground uppercase font-semibold">
                  Respondent / Defendant
                </span>
                <p className="font-semibold text-foreground mt-0.5 truncate">{selectedCase.respondent}</p>
              </div>
            </div>

            {selectedCase.judge && (
              <div className="mt-3 p-3 rounded-xl bg-secondary/30 border border-border text-xs">
                <span className="font-mono text-[10px] text-muted-foreground uppercase font-semibold">
                  Presiding Bench
                </span>
                <p className="font-semibold text-foreground mt-0.5">{selectedCase.judge}</p>
              </div>
            )}

            <div className="mt-4">
              <h5 className="font-mono text-[11px] uppercase tracking-wide text-muted-foreground font-semibold mb-1">
                Judgment &amp; Injunction Synopsis
              </h5>
              <p className="text-xs text-foreground/90 leading-relaxed bg-secondary/30 p-3.5 rounded-xl border border-border">
                {selectedCase.evidenceSummary}
              </p>
            </div>

            <div className="mt-4 rounded-xl border border-risk-moderate/40 bg-risk-moderate-soft/60 p-3.5 text-xs text-risk-moderate flex items-start gap-2">
              <AlertTriangle className="size-4 shrink-0 mt-0.5" />
              <div>
                <strong className="font-semibold">Lis Pendens Notice:</strong> Section 52 of the Transfer of Property Act binds any transferee to the decree of this suit. Clearance or indemnity required prior to deed execution.
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
              <span className="font-mono text-[11px]">
                Grounding: e-Courts Case Information System 3.0
              </span>
              <span className="font-mono text-primary font-medium">
                Certified Extract
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
