import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileBadge,
  FileCheck2,
  FileText,
  Info,
  KeyRound,
  LandPlot,
  Layers,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Stamp,
  UserCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { OWNERSHIP_TIMELINE, type OwnershipRecord } from "./content";
import { Live } from "./Live";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function OwnershipVerification() {
  const [selectedRecordId, setSelectedRecordId] = useState<string>(OWNERSHIP_TIMELINE[3]?.id || "");
  const selectedRecord = OWNERSHIP_TIMELINE.find((r) => r.id === selectedRecordId) || OWNERSHIP_TIMELINE[3]!;

  return (
    <section id="ownership" className="relative scroll-mt-20 py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Title & Chain of Custody"
          title="Know Who Owns the Land. Understand Its History."
          intro="A property is only as secure as the chain of transactions behind it. We reconstruct the title succession deed-by-deed, identifying continuity gaps, unverified mutations, and conflicting claims."
        />

        {/* Current Recorded Owner Summary Card */}
        <Reveal className="mt-12">
          <div className="rounded-3xl border border-border bg-paper p-6 sm:p-8 shadow-card">
            <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] items-center">
              <div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-risk-low-soft px-3 py-1 font-mono text-xs font-semibold text-risk-low">
                    <UserCheck className="size-3.5" /> Current Recorded Owner
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    SRO Index-II Synchronised
                  </span>
                </div>

                <h3 className="font-display mt-3 text-3xl font-medium text-foreground">
                  Anand R. Verma
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Acquired via Registered Absolute Sale Deed on 14 October 2019 (Doc No. 6712/2019)
                </p>

                <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-border pt-4 text-xs">
                  <div>
                    <span className="font-mono text-[10px] text-muted-foreground uppercase">
                      Land Parcel
                    </span>
                    <p className="font-semibold text-foreground mt-0.5">Plot 214/3, Sy 58/3</p>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-muted-foreground uppercase">
                      Revenue Khata
                    </span>
                    <p className="font-semibold text-foreground mt-0.5">e-Aasthi KA-BLR-9941</p>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-muted-foreground uppercase">
                      Title Continuity
                    </span>
                    <p className="font-semibold text-risk-low mt-0.5 flex items-center gap-1">
                      <CheckCircle2 className="size-3" /> 4 Transfers Traced
                    </p>
                  </div>
                </div>
              </div>

              {/* Status Alert Badge */}
              <div className="rounded-2xl border border-risk-moderate/40 bg-risk-moderate-soft/40 p-5">
                <div className="flex items-start gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-risk-moderate text-primary-foreground">
                    <AlertTriangle className="size-4" />
                  </span>
                  <div>
                    <h4 className="font-display text-base font-semibold text-foreground">
                      Historical Succession Observation
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      In the 2012 release deed transfer, one coparcener was recorded as a minor. No explicit district court sanction certificate was indexed in the deed copy.
                    </p>
                    <div className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] font-medium text-risk-moderate">
                      <span>Flagged for legal counsel review · Node 03</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Interactive Chronological Title Spine */}
        <div className="mt-16">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
            <div>
              <p className="eyebrow text-muted-foreground">Sequential Title Chain (30 Years)</p>
              <h3 className="font-display mt-1 text-2xl font-medium text-foreground">
                Documented Ownership History (1994 – 2026)
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground bg-secondary px-3 py-1 rounded-full border border-border">
              <Clock className="size-3.5 text-primary" /> Unbroken Chain of Title Verified
            </span>
          </div>

          {/* Stepper Timeline Nav */}
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3">
            {OWNERSHIP_TIMELINE.map((item, i) => {
              const isSelected = item.id === selectedRecordId;
              const isVerified = item.status === "verified";
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedRecordId(item.id)}
                  className={cn(
                    "text-left p-4 rounded-2xl border transition-all cursor-pointer relative",
                    isSelected
                      ? "border-primary bg-paper shadow-lift ring-2 ring-primary/20 -translate-y-0.5"
                      : "border-border bg-secondary/30 hover:bg-secondary/60 hover:border-primary/30"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "font-mono text-xs font-bold px-2.5 py-0.5 rounded-md",
                        isSelected
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-foreground"
                      )}
                    >
                      {item.year}
                    </span>
                    <span
                      className={cn(
                        "font-mono text-[10px] font-semibold px-2 py-0.5 rounded-full",
                        isVerified
                          ? "bg-risk-low-soft text-risk-low"
                          : "bg-risk-moderate-soft text-risk-moderate"
                      )}
                    >
                      {isVerified ? "Verified" : "Review"}
                    </span>
                  </div>

                  <p className="mt-2.5 font-display text-sm font-semibold text-foreground leading-snug truncate">
                    {item.type}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground truncate">
                    Owner: {item.owner}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Two-Pane Deep Title Inspection Studio */}
          <div className="mt-6 rounded-3xl border border-border bg-paper p-6 sm:p-8 shadow-card">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
              {/* Left Pane: Detailed Transaction Metadata */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <div>
                    <span className="font-mono text-xs text-primary font-semibold">
                      DEED AUDIT: NODE {selectedRecord.id.toUpperCase()}
                    </span>
                    <h4 className="font-display text-xl font-semibold text-foreground mt-0.5">
                      {selectedRecord.type} ({selectedRecord.year})
                    </h4>
                  </div>
                  <span className="font-mono text-xs bg-secondary px-2.5 py-1 rounded-md text-foreground border border-border">
                    Doc: {selectedRecord.deedNo}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-secondary/40 border border-border">
                    <span className="font-mono text-[10px] text-muted-foreground uppercase font-semibold">
                      Grantor / Predecessor
                    </span>
                    <p className="font-semibold text-foreground mt-0.5">Prior Registered Owner</p>
                  </div>
                  <div className="p-3 rounded-xl bg-secondary/40 border border-border">
                    <span className="font-mono text-[10px] text-muted-foreground uppercase font-semibold">
                      Recorded Owner / Grantee
                    </span>
                    <p className="font-semibold text-foreground mt-0.5">{selectedRecord.owner}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-secondary/40 border border-border">
                    <span className="font-mono text-[10px] text-muted-foreground uppercase font-semibold">
                      Registered SRO Jurisdiction
                    </span>
                    <p className="font-semibold text-foreground mt-0.5">{selectedRecord.sro}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-secondary/40 border border-border">
                    <span className="font-mono text-[10px] text-muted-foreground uppercase font-semibold">
                      Parcel Area Recorded
                    </span>
                    <p className="font-semibold text-foreground mt-0.5">{selectedRecord.area}</p>
                  </div>
                </div>

                <div>
                  <h5 className="font-mono text-[11px] uppercase tracking-wide text-muted-foreground font-semibold mb-1.5">
                    Legal Summary &amp; Due Diligence Notes
                  </h5>
                  <p className="text-xs text-foreground/90 leading-relaxed bg-secondary/30 p-3.5 rounded-xl border border-border">
                    {selectedRecord.notes}
                  </p>
                </div>

                {selectedRecord.discrepancy && (
                  <div className="rounded-xl border border-risk-moderate/40 bg-risk-moderate-soft/60 p-3.5 text-xs text-risk-moderate flex items-start gap-2">
                    <AlertTriangle className="size-4 shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-semibold">Observation Flagged:</strong>{" "}
                      <span>{selectedRecord.discrepancy}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Pane: Verified SRO Document Archive */}
              <div className="rounded-2xl border border-border bg-secondary/40 p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-border pb-3">
                    <span className="font-mono text-xs font-semibold text-foreground flex items-center gap-1.5">
                      <FileBadge className="size-4 text-primary" /> Sub-Registrar Document Dossier
                    </span>
                    <span className="font-mono text-[10px] text-risk-low bg-risk-low-soft px-2 py-0.5 rounded font-semibold">
                      ✓ OCR Extracted
                    </span>
                  </div>

                  <p className="mt-3 text-xs text-muted-foreground leading-relaxed">
                    The following official instruments were retrieved from the Sub-Registrar digital repository, OCR-scanned and reconciled with the village revenue register:
                  </p>

                  <div className="mt-4 space-y-2.5">
                    {selectedRecord.documents.map((doc, idx) => (
                      <div
                        key={doc}
                        className="flex items-center justify-between rounded-xl border border-border bg-paper p-3 text-xs shadow-xs"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="grid size-7 place-items-center rounded-lg bg-secondary text-primary font-mono text-[10px] font-bold shrink-0">
                            0{idx + 1}
                          </span>
                          <span className="font-medium text-foreground truncate">{doc}</span>
                        </div>
                        <span className="font-mono text-[10px] text-muted-foreground shrink-0 ml-2">
                          Digitally Verified
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                  <span className="font-mono text-[11px]">
                    Period: {selectedRecord.period}
                  </span>
                  <span className="font-mono text-primary font-semibold">
                    Torrens Screening Verified
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MANDATORY LEGAL TITLE DISTINCTION DISCLAIMER */}
        <div className="mt-12 rounded-2xl border border-border bg-secondary/60 p-5 sm:p-6">
          <div className="flex items-start gap-3.5">
            <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-forest text-primary-foreground">
              <Scale className="size-4" />
            </span>
            <div>
              <h4 className="font-display text-sm font-semibold text-foreground">
                Crucial Legal Distinction: Recorded Ownership vs. Established Legal Title
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                In India, registration of a conveyance deed and entry into the Revenue Mutation Register does not confer guaranteed, indefeasible title under statutory Torrens registration. {`Bhoomi Verify`} systematically traces and extracts digitized government records, sub-registrar transaction entries, encumbrances and dispute indices to identify continuity and surface risks. This automated synthesis is an evidence-backed due diligence screening aid and does not constitute a legal opinion, title certificate, or guarantee against third-party claims. Prospective purchasers must always retain qualified legal counsel to examine original physical documents and title deeds before executing any transaction.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
