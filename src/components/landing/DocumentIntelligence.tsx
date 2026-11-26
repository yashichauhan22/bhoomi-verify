import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  FileCheck2,
  FileCode2,
  FileSearch,
  FileText,
  Layers,
  ScanText,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Stamp,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type Clause = {
  id: string;
  name: string;
  type: string;
  confidence: number;
  extractedSnippet: string;
  finding: string;
  recommendation: string;
  status: "verified" | "review" | "alert";
};

const CLAUSES: Clause[] = [
  {
    id: "stamp",
    name: "Non-Judicial E-Stamp & Revenue Certificate",
    type: "Revenue Authenticity",
    confidence: 99.4,
    extractedSnippet:
      "Certificate No. IN-KA78921400 · Stamp Duty Paid: ₹2,45,000 · State Treasury Barcode Verified",
    finding: "Valid e-Stamp registered with Government of Karnataka; State Treasury receipt reconciled.",
    recommendation: "Stamp duty matches guideline market value rate under Karnataka Stamp Act.",
    status: "verified",
  },
  {
    id: "schedule",
    name: "Schedule 'A' Property Boundary Demarcation",
    type: "Parcel Identification",
    confidence: 98.7,
    extractedSnippet:
      "All that piece and parcel of land bearing Plot No. 214/3, formed in Survey No. 58, measuring 4,560 Sq Ft.",
    finding: "Matches Survey 58, Hissa 3 RTC Jamabandi and cadastral GIS boundaries within 0.6% tolerance.",
    recommendation: "Physical boundary pins and adjoining owner names match revenue village map.",
    status: "verified",
  },
  {
    id: "vendor",
    name: "Vendor Legal Capacity & Identity Records",
    type: "Party Capacity Verification",
    confidence: 96.2,
    extractedSnippet:
      "Executed by Sri Anand Raj Verma, S/o Late R. K. Verma, residing at No. 42...",
    finding:
      "Name variation flagged: Deed states 'Anand Raj Verma', municipal tax record states 'Anand R. Verma'.",
    recommendation: "Obtain identity clarification affidavit or voter ID cross-reference prior to registration.",
    status: "review",
  },
  {
    id: "encumbrance",
    name: "Encumbrance & Title Warranty Covenant",
    type: "Financial Liability Search",
    confidence: 97.9,
    extractedSnippet:
      "The Vendor covenants that the property is free from all prior mortgages, attachments, charges, except mortgage dated 2021 with State Bank of India...",
    finding:
      "Active equitable mortgage detected; release deed or Bank Satisfaction Certificate missing.",
    recommendation: "Demand original loan closure letter and Form 15 Non-Encumbrance Certificate from SBI.",
    status: "alert",
  },
  {
    id: "indemnity",
    name: "Indemnity & Title Defect Covenant",
    type: "Legal Protection",
    confidence: 98.1,
    extractedSnippet:
      "The Vendor shall keep the Purchaser harmless and indemnified against any loss arising from defective title or undisclosed heir claims...",
    finding: "Comprehensive statutory title indemnity covenant detected, enforceable under Contract Act.",
    recommendation: "Ensure indemnity survives transaction closing and binds heirs and executors.",
    status: "verified",
  },
];

const DOC_TYPES = [
  { id: "deed", label: "Registered Sale Deed (Doc 6712/2019)", active: true },
  { id: "sanction", label: "Municipal Layout Sanction Plan", active: false },
  { id: "oc", label: "Occupancy Certificate (OC)", active: false },
];

export function DocumentIntelligence() {
  const [selectedClauseId, setSelectedClauseId] = useState<string>("schedule");
  const [activeDoc, setActiveDoc] = useState("deed");
  const selectedClause = CLAUSES.find((c) => c.id === selectedClauseId) || CLAUSES[0]!;

  return (
    <section id="documents" className="relative scroll-mt-20 py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Multi-Modal Document AI"
          title="Document Intelligence. Reading What Lies in the Fine Print."
          intro="Historical Indian property deeds and mutation registers are laden with complex legalese, regional scripts, and dense schedules. Our multi-modal document intelligence engine parses scanned deeds, extracting verified metadata in seconds."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_1fr] items-start">
          {/* Scanned Document Interactive Preview with Laser Scan Animation */}
          <Reveal from="left">
            <div className="relative rounded-3xl border border-border bg-paper p-5 sm:p-6 shadow-float overflow-hidden">
              {/* Document Header & Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-terracotta" />
                  <span className="font-mono text-xs text-muted-foreground uppercase font-semibold">
                    Document Stream: {selectedClause.type}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-xs text-primary font-semibold">
                  <ScanText className="size-3.5" /> Optical Resolution: 600 DPI
                </div>
              </div>

              {/* Document Switcher Tabs */}
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                {DOC_TYPES.map((dt) => (
                  <button
                    key={dt.id}
                    type="button"
                    onClick={() => setActiveDoc(dt.id)}
                    className={cn(
                      "px-3 py-1 rounded-lg border font-medium transition-all cursor-pointer text-[11px]",
                      activeDoc === dt.id
                        ? "bg-primary text-primary-foreground border-primary font-semibold shadow-xs"
                        : "bg-secondary/50 text-muted-foreground border-border hover:text-foreground"
                    )}
                  >
                    {dt.label}
                  </button>
                ))}
              </div>

              {/* Simulated Scanned Deed Paper Layout with Active Laser Scanning Bar */}
              <div className="relative mt-4 rounded-2xl border border-border bg-secondary/60 p-6 shadow-inner font-serif text-[11px] leading-relaxed text-foreground select-none overflow-hidden">
                {/* Laser scan line animation */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-transparent via-sage/30 to-transparent animate-scan" />

                {/* Stamp Paper Header Header Block */}
                <div
                  onClick={() => setSelectedClauseId("stamp")}
                  className={cn(
                    "p-3 rounded-xl border transition-all cursor-pointer",
                    selectedClauseId === "stamp"
                      ? "border-primary bg-primary/10 ring-2 ring-primary/20 shadow-xs"
                      : "border-border/80 bg-paper/60 hover:bg-paper"
                  )}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground">
                    <span>GOVERNMENT OF KARNATAKA / REVENUE</span>
                    <span className="text-risk-low font-bold">✓ E-STAMP VERIFIED</span>
                  </div>
                  <p className="font-display text-xs font-bold text-center mt-1 uppercase tracking-wide text-terracotta">
                    INDIAN NON-JUDICIAL STAMP PAPER ₹500
                  </p>
                </div>

                {/* Conveyance Preamble */}
                <div className="mt-3 text-muted-foreground text-[10px] italic">
                  THIS DEED OF ABSOLUTE SALE executed on this 14th day of October 2019 at Bengaluru Sub-Registrar Office...
                </div>

                {/* Party Vendor Bounding Box */}
                <div
                  onClick={() => setSelectedClauseId("vendor")}
                  className={cn(
                    "mt-3 p-2.5 rounded-xl border transition-all cursor-pointer",
                    selectedClauseId === "vendor"
                      ? "border-risk-moderate bg-risk-moderate-soft/60 ring-2 ring-risk-moderate/30"
                      : "border-dashed border-risk-moderate/50 bg-risk-moderate-soft/20 hover:bg-risk-moderate-soft/40"
                  )}
                >
                  <div className="flex items-center justify-between font-mono text-[9px] text-risk-moderate font-bold">
                    <span>PARTY IDENTIFICATION CLAUSE</span>
                    <span>96.2% Confidence</span>
                  </div>
                  <p className="mt-0.5 font-medium">
                    Sri Anand Raj Verma, S/o Late R. K. Verma, aged about 48 years (Vendor)
                  </p>
                </div>

                {/* Schedule Bounding Box */}
                <div
                  onClick={() => setSelectedClauseId("schedule")}
                  className={cn(
                    "mt-3 p-3 rounded-xl border transition-all cursor-pointer",
                    selectedClauseId === "schedule"
                      ? "border-primary bg-primary/15 ring-2 ring-primary/20 shadow-xs"
                      : "border-dashed border-primary/50 bg-primary/5 hover:bg-primary/10"
                  )}
                >
                  <div className="flex items-center justify-between font-mono text-[9px] text-primary font-bold">
                    <span>SCHEDULE 'A' PROPERTY BOUNDARIES</span>
                    <span className="text-risk-low font-bold">✓ 98.7% MATCH</span>
                  </div>
                  <p className="mt-1 font-semibold text-foreground">
                    Plot No. 214/3 in Survey No. 58, measuring 4,560 Sq Ft.
                  </p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">
                    North: 40ft Road · South: Sy 58/4 · East: Private Property · West: Road
                  </p>
                </div>

                {/* Encumbrance Bounding Box */}
                <div
                  onClick={() => setSelectedClauseId("encumbrance")}
                  className={cn(
                    "mt-3 p-2.5 rounded-xl border transition-all cursor-pointer",
                    selectedClauseId === "encumbrance"
                      ? "border-risk-high bg-risk-high-soft/60 ring-2 ring-risk-high/30"
                      : "border-dashed border-risk-high/50 bg-risk-high-soft/20 hover:bg-risk-high-soft/40"
                  )}
                >
                  <div className="flex items-center justify-between font-mono text-[9px] text-risk-high font-bold">
                    <span>ENCUMBRANCE DISCLOSURE</span>
                    <span>⚠ ACTION REQUIRED</span>
                  </div>
                  <p className="mt-0.5">
                    "Subject to equitable mortgage dated 2021 with State Bank of India..."
                  </p>
                </div>

                {/* Signatures & Seal Footer */}
                <div className="mt-4 flex items-center justify-between border-t border-border/80 pt-3 text-[9px] text-muted-foreground font-mono">
                  <span>SRO BIOMETRIC ENROLLED</span>
                  <span>BOOK-I, VOL 412, PAGES 88-106</span>
                </div>
              </div>

              <p className="mt-3 text-center text-xs text-muted-foreground">
                Click any highlighted bounding box on the deed above to inspect AI extraction parameters.
              </p>
            </div>
          </Reveal>

          {/* Extracted Clause Analysis Panel with Clearer Hierarchy */}
          <Reveal from="right">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="eyebrow text-muted-foreground">Extracted Legal Intelligence</p>
                  <h3 className="font-display mt-1 text-2xl font-medium text-foreground">
                    Clause Inspector &amp; Audit
                  </h3>
                </div>
                <span className="font-mono text-xs text-primary font-semibold bg-secondary px-3 py-1 rounded-full border border-border">
                  Confidence: {selectedClause.confidence}%
                </span>
              </div>

              {/* Active Inspected Clause Detail Card */}
              <div className="rounded-3xl border border-border bg-paper p-6 shadow-card space-y-4">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <div>
                    <span className="font-mono text-xs text-muted-foreground uppercase">
                      Selected Clause:
                    </span>
                    <h4 className="font-display text-lg font-semibold text-foreground mt-0.5">
                      {selectedClause.name}
                    </h4>
                  </div>
                  <span
                    className={cn(
                      "font-mono text-xs font-bold px-2.5 py-1 rounded-full",
                      selectedClause.status === "verified" && "bg-risk-low-soft text-risk-low",
                      selectedClause.status === "review" && "bg-risk-moderate-soft text-risk-moderate",
                      selectedClause.status === "alert" && "bg-risk-high-soft text-risk-high"
                    )}
                  >
                    {selectedClause.status === "verified" && "✓ Verified"}
                    {selectedClause.status === "review" && "Needs Review"}
                    {selectedClause.status === "alert" && "Critical Action"}
                  </span>
                </div>

                {/* Snippet Block */}
                <div>
                  <span className="font-mono text-[10px] text-muted-foreground uppercase font-semibold">
                    Extracted Deed Snippet:
                  </span>
                  <div className="mt-1 rounded-xl bg-secondary/50 border border-border p-3 font-mono text-xs text-foreground/90 leading-relaxed">
                    "{selectedClause.extractedSnippet}"
                  </div>
                </div>

                {/* Finding */}
                <div>
                  <span className="font-mono text-[10px] text-muted-foreground uppercase font-semibold">
                    Automated Legal Finding:
                  </span>
                  <p className="mt-1 text-xs text-foreground leading-relaxed">
                    {selectedClause.finding}
                  </p>
                </div>

                {/* Legal Recommendation */}
                <div className="rounded-xl border border-primary/20 bg-secondary/40 p-3.5 text-xs">
                  <span className="font-mono text-[10px] text-primary uppercase font-bold block mb-1">
                    Due Diligence Advisory:
                  </span>
                  <p className="text-muted-foreground leading-relaxed">
                    {selectedClause.recommendation}
                  </p>
                </div>
              </div>

              {/* Horizontal Clause Selector Pills */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                {CLAUSES.map((c) => {
                  const isSelected = c.id === selectedClauseId;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setSelectedClauseId(c.id)}
                      className={cn(
                        "p-3 rounded-xl border text-left transition-all cursor-pointer text-xs",
                        isSelected
                          ? "border-primary bg-paper font-semibold shadow-xs ring-2 ring-primary/15"
                          : "border-border bg-paper/60 hover:bg-paper text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium truncate">{c.name}</span>
                        <span className="font-mono text-[10px] text-primary shrink-0 ml-1">
                          {c.confidence}%
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
