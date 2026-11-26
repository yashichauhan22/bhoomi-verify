import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileCheck2,
  FileSearch,
  FileText,
  KeyRound,
  LandPlot,
  MapPin,
  Printer,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Stamp,
  UserCheck,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { Photo } from "./Photo";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function SampleReportModal({ open, onClose }: Props) {
  if (!open) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-forest-deep/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl border border-border bg-paper shadow-float flex flex-col">
        {/* Modal Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-border bg-primary px-6 py-4 text-primary-foreground">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-xl bg-on-forest/10 text-on-forest">
              <FileCheck2 className="size-5" />
            </span>
            <div>
              <h3 className="font-display text-lg font-medium leading-tight">
                Comprehensive Property Due Diligence Report
              </h3>
              <p className="font-mono text-[11px] opacity-75">
                DOSSIER REF: DD-2026-0417 · Indexed Demonstration Data
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="ivory"
              size="sm"
              onClick={handlePrint}
              className="hidden sm:inline-flex"
            >
              <Printer className="size-3.5" /> Print / Save PDF
            </Button>
            <button
              type="button"
              onClick={onClose}
              className="grid size-9 place-items-center rounded-full bg-on-forest/15 hover:bg-on-forest/25 text-primary-foreground transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>

        {/* Modal Body / Report Document */}
        <div className="p-6 sm:p-10 space-y-8 text-foreground">
          {/* Cover & Fictional Data Notice */}
          <div className="rounded-2xl border border-primary/20 bg-secondary/50 p-4 text-xs flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-terracotta" />
              <span className="font-mono text-muted-foreground">
                FICTIONAL DEMONSTRATION DOSSIER · Illustrative output for due diligence review
              </span>
            </div>
            <span className="font-mono text-[11px] text-primary font-semibold">
              Date: 23 November 2026
            </span>
          </div>

          {/* 1. Property Overview */}
          <div>
            <div className="flex items-center justify-between border-b border-border pb-2">
              <h4 className="font-display text-xl font-medium text-foreground flex items-center gap-2">
                <MapPin className="size-4 text-terracotta" /> 1. Property Overview &amp; Housing Society Identification
              </h4>
              <span className="inline-flex items-center gap-1 rounded-full bg-risk-low-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-risk-low">
                <CheckCircle2 className="size-3" /> Resolved
              </span>
            </div>

            {/* Society Building Photo & Identification Grid */}
            <div className="mt-4 flex flex-col sm:flex-row gap-4 items-start">
              <div className="w-full sm:w-48 shrink-0 overflow-hidden rounded-xl border border-border shadow-xs">
                <Photo
                  image="urbanHighrise"
                  ratio="aspect-[4/3]"
                  className="rounded-xl"
                  zoom={false}
                />
              </div>

              <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs w-full">
                <div className="p-3 rounded-xl bg-secondary/40 border border-border">
                  <span className="font-mono text-[10px] text-muted-foreground uppercase">Project / Society</span>
                  <p className="font-semibold text-foreground mt-0.5">ATS Picturesque Reprieves</p>
                </div>
                <div className="p-3 rounded-xl bg-secondary/40 border border-border">
                  <span className="font-mono text-[10px] text-muted-foreground uppercase">Tower &amp; Structure</span>
                  <p className="font-semibold text-foreground mt-0.5">11 Towers (G+32 Floors)</p>
                </div>
                <div className="p-3 rounded-xl bg-secondary/40 border border-border">
                  <span className="font-mono text-[10px] text-muted-foreground uppercase">RERA Registration</span>
                  <p className="font-semibold text-primary mt-0.5 font-mono">UPRERAPRJ2875</p>
                </div>
                <div className="p-3 rounded-xl bg-secondary/40 border border-border">
                  <span className="font-mono text-[10px] text-muted-foreground uppercase">Jurisdiction Authority</span>
                  <p className="font-semibold text-foreground mt-0.5">Noida Development Authority</p>
                </div>
                <div className="p-3 rounded-xl bg-secondary/40 border border-border">
                  <span className="font-mono text-[10px] text-muted-foreground uppercase">Total Units / Area</span>
                  <p className="font-semibold text-foreground mt-0.5">1,480 Units · 31.0 Acres</p>
                </div>
                <div className="p-3 rounded-xl bg-secondary/40 border border-border">
                  <span className="font-mono text-[10px] text-muted-foreground uppercase">OC / Completion</span>
                  <p className="font-semibold text-risk-low mt-0.5">Towers 1-7 (OC Received)</p>
                </div>
              </div>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              GPS Coordinates: 28.4975° N, 77.4128° E (Sector 152 Noida Expressway). Masterplan zoning conforms to Group Housing Residential (GH-01). Sanctioned building layout matches structural completion certificates within 0.8% tolerance.
            </p>
          </div>

          {/* 2. Ownership Information & Title Continuity */}
          <div>
            <div className="flex items-center justify-between border-b border-border pb-2">
              <h4 className="font-display text-xl font-medium text-foreground flex items-center gap-2">
                <KeyRound className="size-4 text-terracotta" /> 2. Ownership Records &amp; Succession History
              </h4>
              <span className="inline-flex items-center gap-1 rounded-full bg-risk-low-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-risk-low">
                <CheckCircle2 className="size-3" /> 4 Transfers Traced
              </span>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs border border-border rounded-xl overflow-hidden">
                <thead className="bg-secondary/80 font-mono text-[10px] text-muted-foreground uppercase">
                  <tr>
                    <th className="p-3">Period</th>
                    <th className="p-3">Transfer Type</th>
                    <th className="p-3">Recorded Owner(s)</th>
                    <th className="p-3">SRO Deed Ref</th>
                    <th className="p-3">Audit Finding</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <td className="p-3 font-mono">1994 – 2003</td>
                    <td className="p-3 font-medium">Revenue Grant</td>
                    <td className="p-3">Subhash Chandra Rao</td>
                    <td className="p-3 font-mono">Sanad 412/1994</td>
                    <td className="p-3 text-risk-low">Form-10 Verified</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono">2003 – 2012</td>
                    <td className="p-3 font-medium">Sale Deed</td>
                    <td className="p-3">K. R. Venugopal &amp; Lalitha</td>
                    <td className="p-3 font-mono">Doc 1842/2003</td>
                    <td className="p-3 text-risk-low">Consideration Validated</td>
                  </tr>
                  <tr className="bg-risk-moderate-soft/30">
                    <td className="p-3 font-mono">2012 – 2019</td>
                    <td className="p-3 font-medium">Release Deed</td>
                    <td className="p-3">Suresh Venugopal</td>
                    <td className="p-3 font-mono">Doc 3401/2012</td>
                    <td className="p-3 text-risk-moderate font-medium">Minor Coparcener Sanction Missing</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono">2019 – Present</td>
                    <td className="p-3 font-medium">Absolute Sale</td>
                    <td className="p-3 font-semibold text-primary">Anand R. Verma</td>
                    <td className="p-3 font-mono">Doc 6712/2019</td>
                    <td className="p-3 text-risk-low">Biometric Registered</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 3. Document Extraction & Cross-Verification Findings */}
          <div>
            <div className="flex items-center justify-between border-b border-border pb-2">
              <h4 className="font-display text-xl font-medium text-foreground flex items-center gap-2">
                <FileSearch className="size-4 text-terracotta" /> 3. Document Extraction &amp; Cross-Verification
              </h4>
              <span className="font-mono text-xs text-muted-foreground">14 Registered Docs Parsed</span>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 text-xs">
              <div className="p-3.5 rounded-xl border border-border bg-secondary/30 flex items-start gap-3">
                <CheckCircle2 className="size-4 text-risk-low shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-foreground">Revenue Mutation (RTC / Jamabandi)</p>
                  <p className="text-muted-foreground mt-0.5">
                    Mutation entry MR-44/2012 accurately reflected in Bhoomi digital portal. Current Khata is in Vendor Anand R. Verma’s name.
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl border border-border bg-secondary/30 flex items-start gap-3">
                <CheckCircle2 className="size-4 text-risk-low shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-foreground">Litigation Index Search (e-Courts)</p>
                  <p className="text-muted-foreground mt-0.5">
                    No active civil suits, injunction orders or lis pendens entries found in District Court Devanahalli or High Court of Karnataka.
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl border border-border bg-secondary/30 flex items-start gap-3">
                <AlertTriangle className="size-4 text-risk-moderate shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-foreground">Encumbrance Certificate (EC 30-Year)</p>
                  <p className="text-muted-foreground mt-0.5">
                    Form-15 reveals 2021 mortgage charge registered with State Bank of India. Form-16 No Encumbrance Certificate has not been obtained yet.
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl border border-border bg-secondary/30 flex items-start gap-3">
                <AlertTriangle className="size-4 text-risk-moderate shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-foreground">Spelling Variance in Vendor Name</p>
                  <p className="text-muted-foreground mt-0.5">
                    Vendor name recorded as 'Anand Raj Verma' in 2019 Sale Deed and as 'Anand R. Verma' in Municipal Tax receipts. One-and-same person affidavit required.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4. Missing Information & Important Observations */}
          <div>
            <div className="flex items-center justify-between border-b border-border pb-2">
              <h4 className="font-display text-xl font-medium text-foreground flex items-center gap-2">
                <ShieldAlert className="size-4 text-terracotta" /> 4. Missing Information &amp; Required Documents
              </h4>
              <span className="font-mono text-xs text-risk-moderate font-semibold">2 Actionable Items</span>
            </div>

            <ul className="mt-4 space-y-2.5 text-xs">
              <li className="flex items-start gap-2.5 p-3 rounded-xl bg-risk-moderate-soft/40 border border-risk-moderate/30">
                <span className="font-mono font-bold text-risk-moderate">01.</span>
                <div>
                  <strong className="text-foreground">Bank Discharge &amp; Satisfaction Receipt:</strong>
                  <span className="text-muted-foreground ml-1">
                    Demand deed of re-conveyance / registered discharge certificate from SBI for Mortgage registered vide Doc No. 4410/2021 before closing.
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-2.5 p-3 rounded-xl bg-risk-moderate-soft/40 border border-risk-moderate/30">
                <span className="font-mono font-bold text-risk-moderate">02.</span>
                <div>
                  <strong className="text-foreground">Original Minor Coparcener Release Ratification:</strong>
                  <span className="text-muted-foreground ml-1">
                    The minor who signed release in 2012 has since attained majority; obtain an explicit Confirmation Deed ratifying the 2012 partition.
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Report Footer & Legal Notice */}
          <div className="rounded-2xl border border-border bg-secondary/70 p-5 text-xs text-muted-foreground">
            <p className="font-mono text-[10px] uppercase font-semibold text-terracotta">
              Statutory Platform Notice &amp; Legal Disclaimer
            </p>
            <p className="mt-1.5 leading-relaxed">
              This due diligence dossier has been synthesized from automated multi-agent extraction of public state revenue portals, Sub-Registrar indexes, e-Court databases and uploaded title instruments. Findings represent preliminary evidence-backed risk indicators and must not be treated as a definitive legal title certificate or substitute for an advocate’s Title Search Report (TSR).
            </p>
          </div>
        </div>

        {/* Modal Action Bar */}
        <div className="sticky bottom-0 z-20 flex items-center justify-between border-t border-border bg-paper p-4 sm:px-8">
          <span className="text-xs font-mono text-muted-foreground">
            End of Dossier · {BRAND.name}
          </span>
          <div className="flex items-center gap-3">
            <Button type="button" variant="quiet" size="sm" onClick={onClose}>
              Close Preview
            </Button>
            <Button type="button" variant="hero" size="sm" onClick={handlePrint}>
              <Download className="size-3.5" /> Download Report
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
