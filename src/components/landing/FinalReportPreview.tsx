import {
  CheckCircle2,
  Download,
  Eye,
  FileCheck2,
  FileText,
  MapPin,
  ShieldAlert,
  ShieldCheck,
  Stamp,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { BorderBeam } from "./BorderBeam";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SpotlightCard } from "./SpotlightCard";

type FinalReportPreviewProps = {
  onOpenReport?: () => void;
};

export function FinalReportPreview({ onOpenReport }: FinalReportPreviewProps) {
  const handleDownload = () => {
    toast.success("Downloading Sample Due Diligence Dossier (PDF)", {
      description: "Dossier reference BV-2024-DEL-98412 compiled from official registry indices.",
    });
  };

  return (
    <section id="report" className="relative scroll-mt-20 py-14 sm:py-20 bg-secondary/35 border-t border-border overflow-hidden">
      {/* Subtle colorful ambient backdrop */}
      <div className="pointer-events-none absolute -top-36 left-1/3 size-[30rem] rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-36 right-1/4 size-[28rem] rounded-full bg-terracotta/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Report Preview"
          title={
            <>
              See what you{" "}
              <em className="font-normal text-primary italic">actually get.</em>
            </>
          }
          intro="Every search generates a 14-page, evidence-backed report with title continuity graphs, encumbrance certificates, court citations, and statutory approvals."
          align="center"
        />

        <Reveal className="mt-10 mx-auto max-w-5xl">
          <SpotlightCard className="relative overflow-hidden rounded-3xl border border-primary/30 bg-paper p-6 sm:p-8 shadow-card">
            <BorderBeam size={260} duration={12} colorFrom="oklch(0.38 0.07 145)" colorTo="oklch(0.6 0.125 42)" />

            {/* Document Header Ribbon */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-border pb-5">
              <div className="flex items-center gap-3.5">
                <span className="grid size-11 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-xs">
                  <FileCheck2 className="size-5.5" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
                      Bhoomi Verify Dossier
                    </span>
                    <span className="rounded-full bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 px-2.5 py-0.5 font-mono text-[10px] font-bold border border-emerald-500/30">
                      Certified Legal Audit
                    </span>
                  </div>
                  <p className="font-mono text-xs text-muted-foreground mt-0.5">
                    Ref: BV-2024-DEL-98412 · SHA-256: 8f4b9a12 · Timestamped 15 mins ago
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-auto">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-terracotta/30 bg-terracotta/10 px-3 py-1 font-mono text-[11px] font-medium text-terracotta">
                  <Stamp className="size-3 text-terracotta" /> Tamper-Evident SRO Seal
                </span>
              </div>
            </div>

            {/* Compact 3-Column Executive Summary Snapshot */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
              {/* Column 1: Property Photo & Identity */}
              <div className="space-y-3">
                <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-muted-foreground uppercase">
                  <MapPin className="size-3.5 text-primary" />
                  <span>Parcel Identity</span>
                </div>

                <div className="rounded-2xl border border-border/80 bg-secondary/40 p-4 space-y-3 text-xs">
                  {/* Property Photo Thumbnail */}
                  <div className="overflow-hidden rounded-xl border border-border/80 shadow-xs">
                    <Photo image="residential" ratio="aspect-[16/9]" className="w-full" zoom />
                  </div>

                  <div>
                    <span className="text-muted-foreground text-[10px] uppercase font-mono">Property Title</span>
                    <p className="font-display font-semibold text-foreground text-sm mt-0.5">
                      ATS Picturesque Reprieves
                    </p>
                    <p className="text-muted-foreground text-[11px]">Plot SC-01/A-1, Sector 152 Noida</p>
                  </div>
                  <div className="border-t border-border/60 pt-2">
                    <span className="text-muted-foreground text-[10px] uppercase font-mono">Recorded Owner</span>
                    <p className="font-medium text-foreground text-xs mt-0.5">ATS Housing Pvt Ltd</p>
                  </div>
                  <div className="border-t border-border/60 pt-2">
                    <span className="text-muted-foreground text-[10px] uppercase font-mono">Cadastre Extract</span>
                    <p className="font-mono text-[11px] text-foreground mt-0.5">Khasra 214/3 · Hobli Devanahalli</p>
                  </div>
                </div>
              </div>

              {/* Column 2: Audit Findings & Risk Score */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono font-semibold text-muted-foreground uppercase">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="size-3.5 text-primary" />
                    <span>Risk Verdict</span>
                  </div>
                  <span className="bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 font-bold px-2 py-0.5 rounded-full border border-emerald-500/25 text-[11px]">
                    Grade A (92/100)
                  </span>
                </div>

                <div className="rounded-2xl border border-border/80 bg-secondary/40 p-4 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground text-[11px]">30-Yr Deed Chain</span>
                    <span className="rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-semibold px-2 py-0.5 text-[10px] border border-emerald-500/20">
                      ✓ Verified (4 Deeds Clean)
                    </span>
                  </div>
                  <div className="border-t border-border/60 pt-2 flex items-center justify-between">
                    <span className="text-muted-foreground text-[11px]">CERSAI Bank Lien</span>
                    <span className="rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-semibold px-2 py-0.5 text-[10px] border border-emerald-500/20">
                      ✓ Verified (Nil Encumbrance)
                    </span>
                  </div>
                  <div className="border-t border-border/60 pt-2 flex items-center justify-between">
                    <span className="text-muted-foreground text-[11px]">e-Courts Docket</span>
                    <span className="rounded-full bg-terracotta/10 text-terracotta font-semibold px-2 py-0.5 text-[10px] border border-terracotta/20">
                      1 Interim Note
                    </span>
                  </div>
                  <div className="border-t border-border/60 pt-2 flex items-center justify-between">
                    <span className="text-muted-foreground text-[11px]">RERA Escrow</span>
                    <span className="rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-semibold px-2 py-0.5 text-[10px] border border-emerald-500/20">
                      ✓ Verified (Compliant)
                    </span>
                  </div>
                </div>
              </div>

              {/* Column 3: Summary Conclusion & Quick Actions */}
              <div className="space-y-3">
                <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-muted-foreground uppercase">
                  <FileText className="size-3.5 text-primary" />
                  <span>Auditor Conclusion</span>
                </div>

                <div className="rounded-2xl border border-border/80 bg-secondary/40 p-4 space-y-4 text-xs flex flex-col justify-between">
                  <p className="text-[11px] leading-relaxed text-muted-foreground bg-paper/60 p-3 rounded-xl border border-border/60">
                    <strong className="text-foreground">Official Finding:</strong> Title chain is continuous from original 1994 allotment. One commercial arbitration note recorded under CNR DLHC010062892023 with no stay on construction.
                  </p>

                  <div className="space-y-2 pt-1">
                    {onOpenReport && (
                      <Button
                        type="button"
                        variant="hero"
                        size="sm"
                        onClick={onOpenReport}
                        className="w-full gap-2 cursor-pointer justify-center shadow-xs"
                      >
                        <Eye className="size-3.5" />
                        <span>Inspect Full 14-Page Dossier</span>
                      </Button>
                    )}
                    <button
                      type="button"
                      onClick={handleDownload}
                      className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border border-border bg-paper hover:bg-secondary text-[11px] font-medium text-foreground transition-colors cursor-pointer shadow-2xs"
                    >
                      <Download className="size-3.5 text-terracotta" />
                      <span>Download Sample Summary PDF</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Proof Strip */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-[11px] text-muted-foreground">
              <span className="flex items-center gap-1.5 text-foreground/90 font-medium">
                <CheckCircle2 className="size-3.5 text-risk-low" />
                Cross-verified against Sub-Registrar Index-II, High Court CIS &amp; RERA Portal.
              </span>
              <span className="font-mono text-primary font-bold bg-primary/10 px-2.5 py-0.5 rounded-full border border-primary/20">
                14 Pages · 8 Registry Extracts Attached
              </span>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
