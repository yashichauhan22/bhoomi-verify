import { useState, type CSSProperties } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  CircleDashed,
  CircleHelp,
  Clock,
  Download,
  Eye,
  FileCheck2,
  FileCode,
  FileSearch,
  FileSpreadsheet,
  FileText,
  FileWarning,
  Filter,
  Flame,
  Gavel,
  GitCommit,
  HelpCircle,
  KeyRound,
  LandPlot,
  Layers,
  MapPin,
  Scale,
  ScanText,
  Search,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Stamp,
  UserCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { CountUp } from "./CountUp";
import { Live } from "./Live";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { SampleReportModal } from "./SampleReportModal";
import { SectionHeading } from "./SectionHeading";
import { BorderBeam } from "./BorderBeam";

type Status = "verified" | "discrepancy" | "unresolved" | "unavailable";

const STATUS: Record<Status, { label: string; cls: string; icon: typeof CircleCheck }> = {
  verified: { label: "Verified / Matched", cls: "bg-risk-low-soft text-risk-low border-risk-low/30", icon: CircleCheck },
  discrepancy: {
    label: "Potential Risk / Mismatch",
    cls: "bg-risk-high-soft text-risk-high border-risk-high/30",
    icon: CircleAlert,
  },
  unresolved: {
    label: "Needs Review / Incomplete",
    cls: "bg-risk-moderate-soft text-risk-moderate border-risk-moderate/30",
    icon: CircleDashed,
  },
  unavailable: {
    label: "Unavailable in Portal",
    cls: "bg-risk-unknown-soft text-risk-unknown border-risk-unknown/30",
    icon: CircleHelp,
  },
};

type DashboardTab = "overview" | "ownership" | "documents" | "risk";

const OVERVIEW_METRICS = [
  { label: "Due Diligence Score", value: "78 / 100", note: "Conditional Clear to Proceed", tone: "text-primary" },
  { label: "30-Yr Chain of Title", value: "Continuous", note: "4 Verified Conveyance Deeds", tone: "text-risk-low" },
  { label: "Registered Encumbrance", value: "1 Active Lien", note: "SBI Mortgage 2021 (Pending NOC)", tone: "text-risk-moderate" },
  { label: "RERA & OC Sanction", value: "Phase-1 OC", note: "Towers 1-7 Certified Fit", tone: "text-risk-low" },
];

const OVERVIEW_FINDINGS: { section: string; note: string; status: Status; refs: string; category: string }[] = [
  {
    section: "Property Identity & Cadastre",
    note: "Address, survey (Sy 58/3) & khasra (KH-214/3) reconcile with Bhoomi cadastral map within 0.4% tolerance",
    status: "verified",
    refs: "E-01, E-02",
    category: "Identity",
  },
  {
    section: "30-Year Title Succession",
    note: "1994 Grant Sanad → 2003 Sale Deed → 2012 Succession Deed → 2019 Conveyance unbroken lineage",
    status: "verified",
    refs: "E-04 – E-07",
    category: "Title",
  },
  {
    section: "RTC & Jamabandi Mutation",
    note: "Recorded land area 0.42 Ha (4,560 sq ft) strictly matches physical site perimeter geometry",
    status: "verified",
    refs: "E-08",
    category: "Revenue",
  },
  {
    section: "2012 Family Release Deed",
    note: "Minor coparcener release deed executed by natural guardian; no indexed District Court permission order",
    status: "unresolved",
    refs: "E-09",
    category: "Title",
  },
  {
    section: "30-Year SRO Encumbrance (EC)",
    note: "Active mortgage charge with State Bank of India (2021, Doc 4410/2021); formal satisfaction not yet registered",
    status: "unresolved",
    refs: "E-11",
    category: "Encumbrance",
  },
  {
    section: "e-Courts Litigation Docket",
    note: "Zero pending civil suits, original petitions, partition suits or injunctions in local District and High Court benches",
    status: "verified",
    refs: "E-13, E-14",
    category: "Litigation",
  },
  {
    section: "RERA & Municipal Sanction",
    note: "UP RERA Project UPRERAPRJ2875 compliant; Towers 1–7 have valid Occupancy Certificate (OC)",
    status: "verified",
    refs: "E-16",
    category: "Compliance",
  },
  {
    section: "Seller Name Orthography",
    note: "Spelling discrepancy identified: 'Anand Raj Verma' on 2019 title deed vs 'Anand R. Verma' on municipal tax khata",
    status: "discrepancy",
    refs: "E-19, E-20",
    category: "Documents",
  },
];

const AUDITED_DOCS = [
  {
    id: "sale-deed-2019",
    title: "Registered Absolute Sale Deed",
    year: "2019",
    docNo: "Doc No. 6712/2019 (Book-I, Vol. 482)",
    sro: "Sub-Registrar Office, Devanahalli",
    pages: "18 Pages",
    ocrConfidence: "99.2%",
    status: "verified" as Status,
    summary: "Conveyance executed by Suresh Venugopal in favour of Anand R. Verma. Stamp duty paid ₹14,25,000 on market valuation.",
    keyClauses: [
      "Vendor guarantees marketable freehold title free from prior attachments",
      "Full consideration of ₹2,85,00,000 acknowledged via RTGS banking channels",
      "Schedule 'A' Property boundaries precisely match Survey 58/3, Plot 214/3",
    ],
  },
  {
    id: "encumbrance-cert",
    title: "Form-15 Encumbrance Certificate (30-Year)",
    year: "1994–2024",
    docNo: "EC Application No. 2026/KA/88419",
    sro: "Central SRO Digitised Archive",
    pages: "24 Pages",
    ocrConfidence: "97.6%",
    status: "unresolved" as Status,
    summary: "Complete 30-year chronological registry of all registered charges. 1 active mortgage charge detected; lis pendens negative.",
    keyClauses: [
      "2021 Entry: Simple Mortgage in favor of State Bank of India, Commercial Branch (Loan Account #***7184)",
      "Registered charge principal ₹1,20,00,000 against security of Plot 214/3",
      "No Deed of Re-conveyance or Form-16 No-Dues Certificate indexed to date",
    ],
  },
  {
    id: "occupancy-cert",
    title: "Phase-1 Occupancy Certificate (OC)",
    year: "2023",
    docNo: "BMA/OC/SEC-150/2023/104",
    sro: "Town & Country Planning Directorate",
    pages: "6 Pages",
    ocrConfidence: "98.9%",
    status: "verified" as Status,
    summary: "Joint inspection certificate granting full residential occupancy for Towers 1 through 7, ATS Picturesque Reprieves.",
    keyClauses: [
      "Structure completed in strict conformity with Sanctioned Plan Approval #BP-2018/489",
      "Independent Fire Safety Clearance Certificate #CFO/NOC/2023/51 valid through 2026",
      "Electricity, dual-piped sewage treatment plant (STP) and municipal water connected",
    ],
  },
  {
    id: "release-deed-2012",
    title: "Family Partition & Coparcener Release Deed",
    year: "2012",
    docNo: "Doc No. 3401/2012 (Book-I, Vol. 211)",
    sro: "Sub-Registrar Office, Devanahalli",
    pages: "12 Pages",
    ocrConfidence: "96.4%",
    status: "unresolved" as Status,
    summary: "Release of coparcenary share executed by legal heirs of Late K.R. Venugopal in favor of eldest son Suresh Venugopal.",
    keyClauses: [
      "Release executed by surviving widow and two children",
      "Second child noted as minor (age 17) represented by natural mother as guardian",
      "Absence of indexed Civil Court sanction under Section 8 of Hindu Minority & Guardianship Act",
    ],
  },
  {
    id: "land-grant-1994",
    title: "Form-10 Government Grant Sanad",
    year: "1994",
    docNo: "Revenue Sanad Ref. LND/GR-94/118",
    sro: "Tehsil Land Records Office",
    pages: "4 Pages",
    ocrConfidence: "94.8%",
    status: "verified" as Status,
    summary: "Foundational sovereign grant of ryotwari agricultural parcel mutated to Subhash Chandra Rao with non-alienation period expired 2004.",
    keyClauses: [
      "Freehold allotment under Land Grant Rules 1969",
      "Non-alienation restriction period stipulated as 10 years (successfully elapsed July 2004)",
      "Subsequent Non-Agricultural (R-2) DC Conversion Order ALN-104/2008 verified in Gazetted records",
    ],
  },
  {
    id: "rera-certificate",
    title: "RERA Registration Certificate & Escrow Filing",
    year: "2024",
    docNo: "RERA Reg No. UPRERAPRJ2875",
    sro: "Real Estate Regulatory Authority",
    pages: "15 Pages",
    ocrConfidence: "99.5%",
    status: "verified" as Status,
    summary: "Active project registration with quarterly CA financial disclosures. 70% project escrow bank account actively maintained.",
    keyClauses: [
      "Designated Escrow Account maintained with HDFC Bank (A/C ending in 4102)",
      "Project completion scheduled date certified as 31 December 2026",
      "No regulatory stop-work orders or promoter show-cause notices outstanding",
    ],
  },
];

const RISK_DIMENSIONS = [
  {
    id: "title",
    title: "Title Continuity & Succession",
    severity: "low",
    score: 92,
    badge: "Low Risk (92/100)",
    summary: "Unbroken 30-year conveyance chain. Minor coparcener ratification advisable but primary title is marketable.",
    actionable: "Obtain confirmation affidavit from the minor heir who has now attained legal majority (age 29).",
  },
  {
    id: "encumbrance",
    title: "Financial Encumbrance & Mortgages",
    severity: "moderate",
    score: 64,
    badge: "Moderate Attention (64/100)",
    summary: "Active 2021 mortgage with State Bank of India requires formal bank closure and registered discharge deed.",
    actionable: "Do not release seller equity until an official Bank Satisfaction Letter and NOC are executed at the SRO.",
  },
  {
    id: "litigation",
    title: "Litigation & Lis Pendens Docket",
    severity: "low",
    score: 98,
    badge: "Clear (98/100)",
    summary: "Cross-jurisdiction search of 46 District Courts, High Court registry and NGT found zero adverse claims.",
    actionable: "Issue standard public legal notice in one regional and one English daily newspaper 14 days prior to sale.",
  },
  {
    id: "municipal",
    title: "Zoning & Municipal Compliance",
    severity: "low",
    score: 95,
    badge: "Sanctioned (95/100)",
    summary: "Phase-1 Occupancy Certificate in hand for Towers 1-7. Fire safety NOC valid. RERA escrow monitored quarterly.",
    actionable: "Ensure builder executes tripartite maintenance handover agreement to registered Apartment Owners Association.",
  },
];

export function ReportPreview() {
  const [activeTab, setActiveTab] = useState<DashboardTab>("overview");
  const [selectedDocId, setSelectedDocId] = useState<string>("sale-deed-2019");
  const [selectedYearIndex, setSelectedYearIndex] = useState<number>(3);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const selectedDoc = AUDITED_DOCS.find((d) => d.id === selectedDocId) || AUDITED_DOCS[0]!;

  const OWNERSHIP_TIMELINE = [
    {
      year: "1994",
      stage: "Foundational Grant",
      holder: "Subhash Chandra Rao",
      deed: "Form-10 Grant Sanad (LND/GR-94/118)",
      area: "0.42 Ha (Freehold)",
      sro: "Tehsildar Land Records Office",
      status: "Verified",
      notes: "Sovereign ryotwari grant. 10-year lock-in period successfully elapsed July 2004.",
      riskTag: "Title Origin Intact",
    },
    {
      year: "2003",
      stage: "Absolute Conveyance",
      holder: "K. R. Venugopal & Lalitha",
      deed: "Registered Sale Deed (Doc 1842/2003)",
      area: "0.42 Ha (4,560 sq ft)",
      sro: "SRO Devanahalli",
      status: "Verified",
      notes: "Purchased for ₹34,50,000 consideration. Khata mutated into revenue register Vol 18.",
      riskTag: "Full Consideration",
    },
    {
      year: "2012",
      stage: "Coparcenary Succession",
      holder: "Suresh Venugopal",
      deed: "Release Deed (Doc 3401/2012)",
      area: "100% Undivided Share",
      sro: "SRO Devanahalli",
      status: "Review Required",
      notes: "Partition among legal heirs. 1 minor coparcener (age 17) signed via guardian without court sanction.",
      riskTag: "Minor Ratification Required",
    },
    {
      year: "2019",
      stage: "Current Title Holder",
      holder: "Anand R. Verma",
      deed: "Conveyance Deed (Doc 6712/2019)",
      area: "Plot 214/3, ATS Complex",
      sro: "SRO Devanahalli",
      status: "Verified",
      notes: "Registered conveyance for ₹2.85 Cr. Active electronic Khata #814 in municipal records.",
      riskTag: "Present Owner of Record",
    },
  ];

  const activeTimelineItem = OWNERSHIP_TIMELINE[selectedYearIndex] || OWNERSHIP_TIMELINE[0]!;

  return (
    <section id="report" className="relative scroll-mt-20 overflow-clip py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[60%] bg-hero opacity-80" />

      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="Due Diligence Dashboard &amp; Report"
          title={
            <>
              Interactive Property Due Diligence Dashboard.{" "}
              <em className="font-normal text-primary italic">Deep Audit, Evidence-Backed.</em>
            </>
          }
          intro="Explore the comprehensive due diligence dashboard below. Switch between Overview, Ownership, Documents, and Risk Analysis to audit registered title deeds, encumbrances, and municipal sanctions."
        />

        {/* Action Header Banner */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-border bg-paper p-4 sm:px-6 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <Building2 className="size-5" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <p className="text-xs font-mono font-semibold text-primary uppercase">
                  Investigation Target Dossier
                </p>
                <span className="rounded-full bg-secondary px-2 py-0.5 font-mono text-[10px] text-muted-foreground border border-border">
                  Ref: BV-2026-0417
                </span>
              </div>
              <h4 className="font-display text-base font-semibold text-foreground">
                ATS Picturesque Reprieves Group Housing Society · Unit 1402, Tower 4, Sector 150
              </h4>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="quiet"
              size="sm"
              onClick={() => setIsModalOpen(true)}
              className="gap-1.5"
            >
              <Eye className="size-4" /> Full Sample Report
            </Button>
            <Button
              type="button"
              variant="hero"
              size="sm"
              onClick={() => setIsModalOpen(true)}
              className="gap-1.5"
            >
              <Download className="size-4" /> Download Certified PDF
            </Button>
          </div>
        </div>

        {/* MAIN REALISTIC EXPANDED DASHBOARD CONTAINER */}
        <div className="relative mt-6 rounded-3xl border border-border bg-paper shadow-float overflow-hidden">
          <BorderBeam size={340} duration={14} colorFrom="oklch(0.38 0.07 145)" colorTo="oklch(0.6 0.125 42)" />

          {/* Top Bar: Title & Target Quick Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-primary px-6 py-4 text-primary-foreground sm:px-8">
            <div className="flex items-center gap-3">
              <span className="grid size-8 place-items-center rounded-lg bg-on-forest/15 text-on-forest">
                <FileText className="size-4" />
              </span>
              <div>
                <p className="font-display text-lg font-medium leading-tight">
                  Comprehensive Due Diligence Investigation Dossier
                </p>
                <p className="font-mono text-[11px] opacity-75">
                  Survey 58/3, Khasra 214/3 · 27 Central &amp; State Portals Reconciled
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-on-forest/30 bg-on-forest/10 px-3 py-1 font-mono text-[11px]">
                <ShieldCheck className="size-3 text-sage" /> 27 Databases Audited
              </span>
              <span className="rounded-full bg-terracotta px-3 py-1 font-mono text-[11px] font-bold text-primary-foreground">
                Actionable Items (2)
              </span>
            </div>
          </div>

          {/* 4 CORE REQUESTED TABS */}
          <div className="flex flex-wrap items-center gap-1 border-b border-border bg-secondary/50 p-2 sm:px-6">
            {[
              { id: "overview", label: "Overview & Property Dossier", icon: Building2 },
              { id: "ownership", label: "Ownership & 30-Year Chain", icon: KeyRound },
              { id: "documents", label: "Documents & Evidence Archive", icon: FileText },
              { id: "risk", label: "Risk Analysis & Buyer Advisory", icon: ShieldAlert },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as DashboardTab)}
                  className={cn(
                    "flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium transition-all cursor-pointer",
                    isActive
                      ? "bg-paper text-primary shadow-sm font-semibold border border-border"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary",
                  )}
                >
                  <Icon className="size-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* DASHBOARD TAB CONTENT AREAS */}
          <div className="p-6 sm:p-8">
            {/* ============================================================== */}
            {/* TAB 1: OVERVIEW & PROPERTY DOSSIER */}
            {/* ============================================================== */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                {/* Top Metrics Row */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {OVERVIEW_METRICS.map((metric) => (
                    <div key={metric.label} className="rounded-2xl border border-border bg-secondary/40 p-4">
                      <p className="font-mono text-[10px] text-muted-foreground uppercase">
                        {metric.label}
                      </p>
                      <p className={cn("font-display mt-1 text-xl font-medium", metric.tone)}>
                        {metric.value}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground flex items-center gap-1">
                        <CheckCircle2 className="size-3 text-primary shrink-0" /> {metric.note}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Society Building Card + Property Profile */}
                <div className="rounded-2xl border border-border bg-secondary/25 p-5">
                  <div className="grid gap-6 lg:grid-cols-12 items-center">
                    <div className="lg:col-span-4 overflow-hidden rounded-xl border border-border shadow-sm">
                      <Photo
                        image="societyLayout"
                        ratio="aspect-[16/10]"
                        className="rounded-xl"
                        zoom
                      >
                        <div className="absolute top-2 left-2 rounded-full border border-border/80 bg-paper/90 px-2 py-0.5 font-mono text-[9px] text-foreground backdrop-blur">
                          SOCIETY COMPLEX VERIFIED
                        </div>
                        <div className="absolute bottom-2 right-2 rounded-full bg-primary/90 text-primary-foreground px-2 py-0.5 font-mono text-[9px] backdrop-blur">
                          11 TOWERS · 31 ACRES
                        </div>
                      </Photo>
                    </div>

                    <div className="lg:col-span-8 space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-primary font-bold">
                          Housing Society Master Profile
                        </span>
                        <span className="text-muted-foreground">·</span>
                        <span className="font-mono text-xs text-muted-foreground">UP RERA: UPRERAPRJ2875</span>
                        <span className="rounded-full bg-risk-low-soft px-2.5 py-0.5 font-mono text-[10px] font-semibold text-risk-low border border-risk-low/20">
                          Active &amp; Compliant
                        </span>
                      </div>

                      <h4 className="font-display text-xl font-medium text-foreground">
                        ATS Picturesque Reprieves Group Housing Society
                      </h4>

                      <p className="text-xs text-muted-foreground leading-relaxed">
                        Group housing parcel developed over 31.0 acres in Sector 150. Master sanction comprises 11 residential towers (G+32 upper floors) housing 1,480 units. Phase-1 Occupancy Certificate (OC) formally issued for Towers 1 through 7 with municipal water, sub-station power and fire clearance intact.
                      </p>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-xs">
                        <div className="rounded-xl border border-border bg-paper p-2.5">
                          <span className="font-mono text-[10px] text-muted-foreground uppercase">Survey &amp; Hissa</span>
                          <p className="font-semibold text-foreground mt-0.5">Sy 58/3, KH-214/3</p>
                        </div>
                        <div className="rounded-xl border border-border bg-paper p-2.5">
                          <span className="font-mono text-[10px] text-muted-foreground uppercase">Sanctioned Height</span>
                          <p className="font-semibold text-foreground mt-0.5">G + 32 Floors</p>
                        </div>
                        <div className="rounded-xl border border-border bg-paper p-2.5">
                          <span className="font-mono text-[10px] text-muted-foreground uppercase">Occupancy Status</span>
                          <p className="font-semibold text-risk-low mt-0.5">Phase-1 OC Issued</p>
                        </div>
                        <div className="rounded-xl border border-border bg-paper p-2.5">
                          <span className="font-mono text-[10px] text-muted-foreground uppercase">Fire NOC</span>
                          <p className="font-semibold text-foreground mt-0.5">Valid till 2026</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Verification Findings Matrix Table */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-display text-base font-semibold text-foreground">
                      Pillar-by-Pillar Verification Matrix
                    </h4>
                    <span className="font-mono text-xs text-muted-foreground">
                      8 Records Audited · 2 Conditions Noted
                    </span>
                  </div>

                  <div className="overflow-x-auto rounded-2xl border border-border">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-secondary/70 font-mono text-[10px] text-muted-foreground uppercase border-b border-border">
                        <tr>
                          <th className="p-3.5">Investigation Section</th>
                          <th className="p-3.5">Key Audit Finding</th>
                          <th className="p-3.5">Status Indicator</th>
                          <th className="p-3.5">Evidence Citation</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {OVERVIEW_FINDINGS.map((f) => {
                          const s = STATUS[f.status];
                          const Icon = s.icon;
                          return (
                            <tr key={f.section} className="hover:bg-secondary/30 transition-colors">
                              <td className="p-3.5 font-medium text-foreground whitespace-nowrap">{f.section}</td>
                              <td className="p-3.5 text-muted-foreground leading-relaxed">{f.note}</td>
                              <td className="p-3.5 whitespace-nowrap">
                                <span
                                  className={cn(
                                    "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium",
                                    s.cls,
                                  )}
                                >
                                  <Icon className="size-3 shrink-0" />
                                  {s.label}
                                </span>
                              </td>
                              <td className="p-3.5 font-mono text-primary font-medium whitespace-nowrap">{f.refs}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================== */}
            {/* TAB 2: OWNERSHIP & 30-YEAR CHAIN */}
            {/* ============================================================== */}
            {activeTab === "ownership" && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-4">
                  <div>
                    <h4 className="font-display text-lg font-medium text-foreground">
                      30-Year Chronological Title Lineage &amp; Chain of Custody
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      Click any epoch on the chronological timeline below to inspect deed metadata and mutation reconciliation.
                    </p>
                  </div>
                  <span className="font-mono text-xs text-risk-low bg-risk-low-soft border border-risk-low/20 px-3 py-1 rounded-full font-semibold self-start sm:self-auto">
                    Continuous 1994–2026 Chain
                  </span>
                </div>

                {/* Timeline Stepper */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {OWNERSHIP_TIMELINE.map((item, idx) => {
                    const isSelected = selectedYearIndex === idx;
                    return (
                      <button
                        key={item.year}
                        type="button"
                        onClick={() => setSelectedYearIndex(idx)}
                        className={cn(
                          "flex flex-col text-left p-3.5 rounded-2xl border transition-all cursor-pointer",
                          isSelected
                            ? "border-primary bg-primary/5 shadow-sm ring-1 ring-primary/20"
                            : "border-border bg-secondary/30 hover:bg-secondary/60",
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-bold text-primary">{item.year}</span>
                          <span
                            className={cn(
                              "size-2 rounded-full",
                              item.status === "Verified" ? "bg-risk-low" : "bg-risk-moderate",
                            )}
                          />
                        </div>
                        <p className="font-display text-sm font-semibold text-foreground mt-1 truncate">
                          {item.holder}
                        </p>
                        <p className="font-mono text-[10px] text-muted-foreground mt-0.5 truncate">
                          {item.stage}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Active Epoch Detailed Inspection Studio */}
                <div className="rounded-2xl border border-border bg-secondary/20 p-5">
                  <div className="grid gap-6 lg:grid-cols-12">
                    {/* Left: Transaction Metadata */}
                    <div className="lg:col-span-7 space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-wide text-primary font-bold">
                            Epoch {activeTimelineItem.year} Deed Examination
                          </span>
                          <h5 className="font-display text-lg font-medium text-foreground mt-0.5">
                            {activeTimelineItem.holder}
                          </h5>
                        </div>
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold",
                            activeTimelineItem.status === "Verified"
                              ? "bg-risk-low-soft text-risk-low border border-risk-low/20"
                              : "bg-risk-moderate-soft text-risk-moderate border border-risk-moderate/30",
                          )}
                        >
                          {activeTimelineItem.status}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div className="rounded-xl border border-border bg-paper p-3">
                          <span className="font-mono text-[10px] text-muted-foreground uppercase">Instrument</span>
                          <p className="font-semibold text-foreground mt-0.5">{activeTimelineItem.deed}</p>
                        </div>
                        <div className="rounded-xl border border-border bg-paper p-3">
                          <span className="font-mono text-[10px] text-muted-foreground uppercase">Jurisdiction</span>
                          <p className="font-semibold text-foreground mt-0.5">{activeTimelineItem.sro}</p>
                        </div>
                        <div className="rounded-xl border border-border bg-paper p-3">
                          <span className="font-mono text-[10px] text-muted-foreground uppercase">Plot / Extent</span>
                          <p className="font-semibold text-foreground mt-0.5">{activeTimelineItem.area}</p>
                        </div>
                        <div className="rounded-xl border border-border bg-paper p-3">
                          <span className="font-mono text-[10px] text-muted-foreground uppercase">Risk Annotation</span>
                          <p className="font-semibold text-primary mt-0.5">{activeTimelineItem.riskTag}</p>
                        </div>
                      </div>

                      <p className="text-xs text-muted-foreground leading-relaxed bg-paper/60 p-3 rounded-xl border border-border">
                        <strong>Auditor Annotation:</strong> {activeTimelineItem.notes}
                      </p>
                    </div>

                    {/* Right: Revenue Mutation Reconciliation */}
                    <div className="lg:col-span-5 rounded-xl border border-border bg-paper p-4 space-y-3">
                      <div className="flex items-center gap-2 border-b border-border pb-2">
                        <LandPlot className="size-4 text-primary" />
                        <h6 className="font-display text-xs font-semibold text-foreground">
                          Tehsil Jamabandi / Khata Reconciliation
                        </h6>
                      </div>

                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between py-1 border-b border-border/50">
                          <span className="text-muted-foreground font-mono text-[11px]">Bhoomi Mutation #</span>
                          <span className="font-mono font-medium text-foreground">MR-2019-8812</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-border/50">
                          <span className="text-muted-foreground font-mono text-[11px]">Khata Category</span>
                          <span className="font-mono font-medium text-risk-low">A-Khata (Electronic)</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-border/50">
                          <span className="text-muted-foreground font-mono text-[11px]">Tax Assessment</span>
                          <span className="font-mono font-medium text-foreground">Paid Up-to-Date (FY25-26)</span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span className="text-muted-foreground font-mono text-[11px]">Seller Biometric Match</span>
                          <span className="font-mono font-medium text-risk-low flex items-center gap-1">
                            <CheckCircle2 className="size-3 text-risk-low" /> SRO Aadhaar Linked
                          </span>
                        </div>
                      </div>

                      <div className="pt-2">
                        <Button
                          type="button"
                          variant="quiet"
                          size="sm"
                          onClick={() => setIsModalOpen(true)}
                          className="w-full text-xs gap-1"
                        >
                          <Eye className="size-3.5" /> View SRO Certified Extract
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================== */}
            {/* TAB 3: DOCUMENTS & EVIDENCE ARCHIVE */}
            {/* ============================================================== */}
            {activeTab === "documents" && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-4">
                  <div>
                    <h4 className="font-display text-lg font-medium text-foreground">
                      Document OCR Intelligence &amp; Certified Instruments
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      6 Key legal deeds and statutory NOCs extracted with high-resolution semantic OCR parsing.
                    </p>
                  </div>
                  <span className="font-mono text-xs text-primary font-semibold self-start sm:self-auto">
                    6 Files Digitized · 100% Audited
                  </span>
                </div>

                <div className="grid gap-6 lg:grid-cols-12">
                  {/* Left Column: Document Selectable List */}
                  <div className="lg:col-span-5 space-y-2.5">
                    {AUDITED_DOCS.map((doc) => {
                      const isSelected = doc.id === selectedDocId;
                      return (
                        <button
                          key={doc.id}
                          type="button"
                          onClick={() => setSelectedDocId(doc.id)}
                          className={cn(
                            "w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-2",
                            isSelected
                              ? "border-primary bg-primary/5 shadow-sm ring-1 ring-primary/20"
                              : "border-border bg-secondary/30 hover:bg-secondary/60",
                          )}
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[10px] font-bold text-primary">{doc.year}</span>
                              <span className="text-muted-foreground">·</span>
                              <span className="font-mono text-[10px] text-muted-foreground">{doc.pages}</span>
                            </div>
                            <h5 className="font-display text-xs font-semibold text-foreground leading-snug">
                              {doc.title}
                            </h5>
                            <p className="font-mono text-[10px] text-muted-foreground truncate max-w-[220px]">
                              {doc.docNo}
                            </p>
                          </div>

                          <div className="text-right shrink-0">
                            <span
                              className={cn(
                                "inline-block rounded-full px-2 py-0.5 font-mono text-[9px] font-semibold",
                                doc.status === "verified"
                                  ? "bg-risk-low-soft text-risk-low"
                                  : "bg-risk-moderate-soft text-risk-moderate",
                              )}
                            >
                              {doc.status === "verified" ? "Verified" : "Review"}
                            </span>
                            <p className="font-mono text-[9px] text-sage mt-1">OCR {doc.ocrConfidence}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Right Column: Selected Document Inspector */}
                  <div className="lg:col-span-7 rounded-2xl border border-border bg-paper p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-wide text-primary font-bold">
                          Selected Legal Instrument
                        </span>
                        <h5 className="font-display text-base font-semibold text-foreground mt-0.5">
                          {selectedDoc.title}
                        </h5>
                        <p className="font-mono text-[11px] text-muted-foreground mt-0.5">
                          {selectedDoc.docNo} · {selectedDoc.sro}
                        </p>
                      </div>

                      <div className="text-right">
                        <span className="font-mono text-xs font-semibold text-primary">
                          OCR Confidence: {selectedDoc.ocrConfidence}
                        </span>
                        <div className="h-1.5 w-28 bg-secondary rounded-full overflow-hidden mt-1">
                          <div className="h-full bg-primary rounded-full" style={{ width: selectedDoc.ocrConfidence }} />
                        </div>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {selectedDoc.summary}
                      </p>
                    </div>

                    <div className="rounded-xl border border-border bg-secondary/30 p-3.5 space-y-2">
                      <span className="font-mono text-[10px] text-foreground uppercase font-bold tracking-wider">
                        Extracted Contractual Clauses &amp; Highlights:
                      </span>
                      <ul className="space-y-1.5 text-xs text-muted-foreground">
                        {selectedDoc.keyClauses.map((clause, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <Check className="size-3.5 text-primary shrink-0 mt-0.5" />
                            <span>{clause}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="font-mono text-[10px] text-muted-foreground">
                        Certified Digital Signature Verified (CCA India)
                      </span>
                      <Button
                        type="button"
                        variant="hero"
                        size="sm"
                        onClick={() => setIsModalOpen(true)}
                        className="gap-1.5 text-xs"
                      >
                        <Eye className="size-3.5" /> Open Full Instrument Modal
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================== */}
            {/* TAB 4: RISK ANALYSIS & BUYER ADVISORY */}
            {/* ============================================================== */}
            {activeTab === "risk" && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-4">
                  <div>
                    <h4 className="font-display text-lg font-medium text-foreground">
                      Multi-Dimensional Risk Matrix &amp; Pre-Closing Advisory
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      Structured analysis of potential encumbrances, title defects, and actionable safeguards.
                    </p>
                  </div>
                  <span className="font-mono text-xs text-risk-moderate bg-risk-moderate-soft border border-risk-moderate/30 px-3 py-1 rounded-full font-semibold self-start sm:self-auto">
                    2 Actionable Safeguards Required
                  </span>
                </div>

                {/* 4 Risk Dimension Cards */}
                <div className="grid gap-4 sm:grid-cols-2">
                  {RISK_DIMENSIONS.map((dim) => (
                    <div
                      key={dim.id}
                      className={cn(
                        "rounded-2xl border p-4 space-y-2.5",
                        dim.severity === "low"
                          ? "border-border bg-secondary/30"
                          : "border-risk-moderate/40 bg-risk-moderate-soft/25",
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <h5 className="font-display text-sm font-semibold text-foreground">
                          {dim.title}
                        </h5>
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold",
                            dim.severity === "low"
                              ? "bg-risk-low-soft text-risk-low border border-risk-low/20"
                              : "bg-risk-moderate-soft text-risk-moderate border border-risk-moderate/30",
                          )}
                        >
                          {dim.badge}
                        </span>
                      </div>

                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {dim.summary}
                      </p>

                      <div className="rounded-xl border border-border/80 bg-paper/80 p-2.5 text-[11px]">
                        <span className="font-mono text-[10px] text-terracotta uppercase font-bold">
                          Actionable Buyer Safeguard:
                        </span>
                        <p className="text-foreground mt-0.5">{dim.actionable}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pre-Closing Buyer Checklist Banner */}
                <div className="rounded-2xl border border-primary/30 bg-primary/5 p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Shield className="size-4 text-primary" />
                        <h5 className="font-display text-sm font-semibold text-foreground">
                          Recommended Pre-Disbursement Checklist
                        </h5>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed max-w-2xl">
                        1. Require seller to produce State Bank of India Loan Closure NOC. 2. Execute minor coparcener ratification deed. 3. Retain 15% escrow balance pending physical Khata transfer.
                      </p>
                    </div>

                    <Button
                      type="button"
                      variant="hero"
                      size="sm"
                      onClick={() => setIsModalOpen(true)}
                      className="shrink-0 gap-1.5"
                    >
                      <Download className="size-3.5" /> Download Full Legal Opinion
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ASSESSMENT TIERS REFERENCE (PRESERVED & REFINED) */}
        <div className="mt-16 grid gap-8 lg:grid-cols-2 items-center">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-primary font-semibold">
              Risk Evaluation Taxonomy
            </span>
            <h3 className="font-display mt-2 text-2xl font-medium text-foreground">
              Consistent, Objective Risk Status Indicators
            </h3>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              Every property document, revenue entry and registration record is evaluated against verified public databases. Findings are systematically classified using standardized color-coded indicators so buyers and lenders know exactly what requires attention.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <Button type="button" variant="hero" onClick={() => setIsModalOpen(true)}>
                <Eye className="size-4" /> Explore Sample Report Dossier
              </Button>
            </div>
          </div>

          <div className="space-y-3">
            {[
              {
                label: "Lower identified risk (Green)",
                body: "No significant contradictions or title gaps found in available digitized records.",
                bar: "bg-risk-low",
                soft: "bg-risk-low-soft",
              },
              {
                label: "Needs review / Incomplete (Orange)",
                body: "Items identified that require clarification, missing certificates or satisfaction deeds before closing.",
                bar: "bg-risk-moderate",
                soft: "bg-risk-moderate-soft",
              },
              {
                label: "Potential risk / Mismatch (Terracotta)",
                body: "Conflicting claims, boundary area mismatches or legal discrepancies that need immediate legal scrutiny.",
                bar: "bg-risk-high",
                soft: "bg-risk-high-soft",
              },
              {
                label: "Unavailable in Portal (Neutral)",
                body: "Records that are non-digitised or require manual in-person revenue inspection.",
                bar: "bg-risk-unknown",
                soft: "bg-risk-unknown-soft",
              },
            ].map((c) => (
              <div
                key={c.label}
                className={cn("flex gap-3.5 rounded-2xl p-4 border border-border/80 transition-all", c.soft)}
              >
                <span className={cn("mt-1 h-7 w-1.5 shrink-0 rounded-full", c.bar)} />
                <div>
                  <p className="font-semibold text-xs text-foreground">{c.label}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">{c.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SAMPLE REPORT MODAL */}
      <SampleReportModal open={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
