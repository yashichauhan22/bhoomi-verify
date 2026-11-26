import { useState, useTransition } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Copy,
  ExternalLink,
  FileCheck2,
  FileSearch,
  Filter,
  Globe2,
  Hash,
  LandPlot,
  Loader2,
  MapPin,
  MapPinned,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { BorderBeam } from "./BorderBeam";
import type { MediaKey } from "./media";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SpotlightCard } from "./SpotlightCard";

type SearchCategory = "project" | "rera" | "address" | "plot" | "khasra" | "district";

type CategoryConfig = {
  id: SearchCategory;
  label: string;
  icon: typeof Building2;
  placeholder: string;
  samples: string[];
};

const CATEGORIES: CategoryConfig[] = [
  {
    id: "project",
    label: "Project / Society Name",
    icon: Building2,
    placeholder: "Enter project or society name (e.g. ATS Picturesque Reprieves, Sobha Dream Acres)",
    samples: [
      "ATS Picturesque Reprieves, Noida",
      "Sobha Dream Acres, Bengaluru",
      "Godrej Woods, Sector 43 Noida",
      "DLF The Camellias, Gurugram",
    ],
  },
  {
    id: "rera",
    label: "RERA Registration",
    icon: Hash,
    placeholder: "Enter state RERA ID (e.g. UPRERAPRJ2875, PRM/KA/RERA/1251/446)",
    samples: [
      "UPRERAPRJ2875 (ATS Picturesque Reprieves)",
      "UPRERAPRJ2977 (ATS Knightsbridge)",
      "PRM/KA/RERA/1251/446/PR/170915/000234",
    ],
  },
  {
    id: "address",
    label: "Property Address",
    icon: MapPin,
    placeholder: "Enter street, locality, village or landmark",
    samples: [
      "Sy No. 58, Outer Ring Road, Bellandur, Bengaluru",
      "Sector 57, Golf Course Extension Rd, Gurugram",
      "Baner Pashan Link Road, Pune",
    ],
  },
  {
    id: "plot",
    label: "Plot Number",
    icon: LandPlot,
    placeholder: "Enter layout plot number and sector/colony",
    samples: ["Plot No. 42, Sector 57, Gurugram", "Plot 118, BDA Layout 4th Block, Koramangala"],
  },
  {
    id: "khasra",
    label: "Khasra / Survey Number",
    icon: FileSearch,
    placeholder: "Enter Khasra / Survey / Hissa number (e.g. Khasra 214/3, Sy 58)",
    samples: ["Khasra 214/3, Devanahalli Hobli", "Khasra 142/1 min, Tehsil Sohna", "Survey 58, Hissa 3B"],
  },
  {
    id: "district",
    label: "District / Tehsil",
    icon: MapPinned,
    placeholder: "Search by District and Taluk / Tehsil",
    samples: ["Bengaluru Urban, Karnataka", "Gurugram, Haryana", "Gautam Buddha Nagar, UP"],
  },
];

type SearchResult = {
  title: string;
  category: string;
  location: string;
  khasra: string;
  rera: string;
  recordedOwner: string;
  area: string;
  verifiedChecks: number;
  flags: number;
  lastUpdated: string;
  image: MediaKey;
  authority: string;
  encumbranceStatus: string;
  litigationStatus: string;
  zoningStatus: string;
  score: number;
};

const SAMPLE_RESULTS: Record<SearchCategory, SearchResult> = {
  project: {
    title: "ATS Picturesque Reprieves (Group Housing)",
    category: "Residential Society & Group Housing",
    location: "Plot No. SC-01/A-1, Sector 152, Expressway, Noida, UP",
    khasra: "Plot SC-01/A-1, Noida Masterplan Sector 152",
    rera: "UPRERAPRJ2875 (UP-RERA Registered)",
    recordedOwner: "ATS Housing Private Limited",
    area: "31.0 Acres / 1,480 Residential Apartments",
    verifiedChecks: 8,
    flags: 4,
    lastUpdated: "Synchronised 15 mins ago",
    image: "condo",
    authority: "Noida Development Authority",
    encumbranceStatus: "Active Mortgage (SBI Commercial)",
    litigationStatus: "1 Active High Court Suit (DLHC010062892023)",
    zoningStatus: "Group Housing GH-01 Approved",
    score: 72,
  },
  rera: {
    title: "ATS Picturesque Reprieves (UPRERAPRJ2875)",
    category: "UP-RERA Project Due Diligence Dossier",
    location: "Sector 152, Express Zone, Noida, Uttar Pradesh",
    khasra: "Noida Authority Master Plan Sector 152",
    rera: "UPRERAPRJ2875",
    recordedOwner: "Promoter: ATS Housing Private Limited",
    area: "31.0 Acres / 11 Towers (G+32)",
    verifiedChecks: 8,
    flags: 4,
    lastUpdated: "Synced from UP-RERA Portal",
    image: "apartment",
    authority: "UP-RERA Regulatory Authority",
    encumbranceStatus: "Bank Escrow 70% Account Compliant",
    litigationStatus: "1 Case Indexed (Delhi High Court)",
    zoningStatus: "G+32 Floors Sanctioned",
    score: 74,
  },
  address: {
    title: "Bellandur Outer Ring Road Parcel",
    category: "Commercial / Mixed Development",
    location: "Outer Ring Road, Bellandur, Bengaluru Urban",
    khasra: "Survey 58/3, Plot 214/3",
    rera: "Approved Zone R-2 (BBMP Sanctioned)",
    recordedOwner: "Anand R. Verma & 2 Others",
    area: "4,560 Sq Ft (0.104 Acre)",
    verifiedChecks: 7,
    flags: 1,
    lastUpdated: "Synced 2 hours ago",
    image: "commercial",
    authority: "Bruhat Bengaluru Mahanagara Palike (BBMP)",
    encumbranceStatus: "Nil Encumbrance (Form 15 Verified)",
    litigationStatus: "No Pending Lis Pendens Registered",
    zoningStatus: "Commercial-Mixed Approved",
    score: 91,
  },
  plot: {
    title: "Plot No. 42 Residential Layout",
    category: "Approved Plotted Development",
    location: "Sector 57, Gurugram, Haryana",
    khasra: "Khasra 412/12, Tehsil Wazirabad",
    rera: "HRERA-PKL-GGM-142",
    recordedOwner: "Rajiv Singhania",
    area: "300 Sq Yards (250.8 Sq m)",
    verifiedChecks: 8,
    flags: 0,
    lastUpdated: "Synced today",
    image: "gated",
    authority: "DTCP Haryana & HSVP",
    encumbranceStatus: "Clear Title / Discharged 2018",
    litigationStatus: "Zero Court Disputes Traced",
    zoningStatus: "Residential Plotted Zone",
    score: 98,
  },
  khasra: {
    title: "Khasra 214/3 Cadastral Parcel",
    category: "Agricultural / Conversion Applied",
    location: "Devanahalli Hobli, Bengaluru Rural",
    khasra: "KH-214/3 (Survey 58)",
    rera: "Not Applicable (Individual Land)",
    recordedOwner: "R. K. Narayana (Recorded on RTC)",
    area: "0.42 Ha (1.038 Acres)",
    verifiedChecks: 6,
    flags: 2,
    lastUpdated: "Synced 45 mins ago",
    image: "land",
    authority: "Karnataka Revenue Department",
    encumbranceStatus: "Family Release Deed Under Review",
    litigationStatus: "Civil Injunction Scanned Clean",
    zoningStatus: "Conversion Pending Approval",
    score: 68,
  },
  district: {
    title: "Bengaluru Urban Registry Index",
    category: "Taluk & SRO Records Search",
    location: "Bengaluru Urban District, Karnataka",
    khasra: "District Jurisdiction SRO-14",
    rera: "State Real Estate Regulatory Authority",
    recordedOwner: "Index-II Digital Records",
    area: "Multiple Parcels Available",
    verifiedChecks: 9,
    flags: 0,
    lastUpdated: "State Portal Live",
    image: "township",
    authority: "Department of Stamps and Registration",
    encumbranceStatus: "SRO Index-II Fully Digitised",
    litigationStatus: "Civil Court CIS 3.0 Connected",
    zoningStatus: "CDP 2031 Comprehensive Masterplan",
    score: 95,
  },
};

const REGIONS = [
  "All India (27 Public Registries)",
  "Uttar Pradesh (UP-RERA & Bhulekh)",
  "Karnataka (Bhoomi & Kaveri 2.0)",
  "Haryana (HRERA & Jamabandi)",
  "Delhi NCR (DLHC & DDA GIS)",
  "Maharashtra (MahaRERA & IGR)",
];

type PropertySearchProps = {
  onOpenReport?: () => void;
};

export function PropertySearch({ onOpenReport }: PropertySearchProps) {
  const [activeCategory, setActiveCategory] = useState<SearchCategory>("project");
  const [query, setQuery] = useState("ATS Picturesque Reprieves, Noida");
  const [selectedRegion, setSelectedRegion] = useState(REGIONS[0]);
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState(0);
  const [hasSearched, setHasSearched] = useState(true);
  const [result, setResult] = useState<SearchResult | null>(SAMPLE_RESULTS.project);
  const [, startTransition] = useTransition();

  const activeConfig = CATEGORIES.find((c) => c.id === activeCategory) ?? CATEGORIES[0]!;

  const handleCategoryChange = (cat: SearchCategory) => {
    setActiveCategory(cat);
    const cfg = CATEGORIES.find((c) => c.id === cat);
    if (cfg && cfg.samples.length > 0) {
      setQuery(cfg.samples[0]!);
    } else {
      setQuery("");
    }
    setResult(SAMPLE_RESULTS[cat]);
    setHasSearched(true);
  };

  const executeSearch = (customQuery?: string) => {
    const q = customQuery ?? query;
    if (!q.trim()) return;

    setIsScanning(true);
    setScanStep(0);
    // Notify Officer Alok to start scanning animation
    window.dispatchEvent(new CustomEvent("bhv:scanning", { detail: { scanning: true } }));

    const timer1 = setTimeout(() => setScanStep(1), 300);
    const timer2 = setTimeout(() => setScanStep(2), 650);
    const timer3 = setTimeout(() => setScanStep(3), 1000);

    const timer4 = setTimeout(() => {
      startTransition(() => {
        setIsScanning(false);
        setHasSearched(true);
        setResult(SAMPLE_RESULTS[activeCategory]);
        // Notify Officer Alok scan is done
        window.dispatchEvent(new CustomEvent("bhv:scanning", { detail: { scanning: false } }));
      });
    }, 1300);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  };

  const handleSampleClick = (sample: string) => {
    setQuery(sample);
    executeSearch(sample);
  };

  const handleCopyRef = () => {
    if (result) {
      navigator.clipboard?.writeText(`${result.title} · ${result.rera} · ${result.location}`);
      toast.success("Property reference copied to clipboard");
    }
  };

  return (
    <section id="search" className="relative scroll-mt-20 py-12 sm:py-16 bg-secondary/35 border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Autonomous Registry Search"
          title="Instant Property Due Diligence Investigation"
          intro="Search any housing society, land parcel, RERA registration or layout plot across India to examine registered ownership, court injunctions, bank encumbrances and municipal approvals."
          align="center"
        />

        <div className="mt-8 mx-auto max-w-3xl">
          {/* Category Tabs with Compact Professional SaaS Styling */}
          <div className="mx-auto flex flex-wrap items-center justify-center gap-1 p-1 rounded-2xl border border-border bg-paper shadow-xs">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = cat.id === activeCategory;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xl transition-all cursor-pointer",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-xs font-semibold"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/70",
                  )}
                >
                  <Icon className="size-3.5" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Compact Focused Property Search Console */}
          <div className="mt-4 space-y-3">
            <SpotlightCard className="rounded-2xl border border-border bg-paper p-4 sm:p-5 shadow-card">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                executeSearch();
              }}
              onMouseEnter={() =>
                window.dispatchEvent(new CustomEvent("bhv:search-hover", { detail: { hovering: true } }))
              }
              onMouseLeave={() =>
                window.dispatchEvent(new CustomEvent("bhv:search-hover", { detail: { hovering: false } }))
              }
              className="space-y-3"
            >
              <div className="flex flex-col sm:flex-row gap-2.5">
                {/* Region Selector Pill */}
                <div className="relative shrink-0 sm:w-44">
                  <div className="relative">
                    <Globe2 className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-primary" />
                    <select
                      value={selectedRegion}
                      onChange={(e) => setSelectedRegion(e.target.value)}
                      className="w-full h-11 pl-9 pr-7 rounded-xl border border-border bg-background text-xs font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary appearance-none cursor-pointer"
                    >
                      {REGIONS.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 size-3 text-muted-foreground pointer-events-none" />
                  </div>
                </div>

                {/* Primary Query Input */}
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() =>
                      window.dispatchEvent(new CustomEvent("bhv:search-hover", { detail: { hovering: true } }))
                    }
                    onBlur={() =>
                      window.dispatchEvent(new CustomEvent("bhv:search-hover", { detail: { hovering: false } }))
                    }
                    onMouseEnter={() =>
                      window.dispatchEvent(new CustomEvent("bhv:search-hover", { detail: { hovering: true } }))
                    }
                    onMouseLeave={() =>
                      window.dispatchEvent(new CustomEvent("bhv:search-hover", { detail: { hovering: false } }))
                    }
                    placeholder={activeConfig.placeholder}
                    className="w-full h-11 pl-10 pr-9 rounded-xl border border-border bg-background text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 size-4.5 rounded-full grid place-items-center text-muted-foreground hover:text-foreground cursor-pointer"
                    >
                      <X className="size-3" />
                    </button>
                  )}
                </div>

                {/* Submit Action Button */}
                <Button
                  type="submit"
                  variant="hero"
                  size="default"
                  disabled={isScanning}
                  className="h-11 shrink-0 px-4.5 gap-2 text-xs font-medium shadow-xs hover:shadow transition-all rounded-xl"
                >
                  {isScanning ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      <span>Investigating...</span>
                    </>
                  ) : (
                    <>
                      <Search className="size-4 stroke-[2.2]" />
                      <span>Search Property</span>
                      <kbd className="hidden sm:inline-block ml-0.5 rounded bg-on-forest/20 px-1 py-0.5 text-[9px] font-mono opacity-85">
                        ↵
                      </kbd>
                    </>
                  )}
                </Button>
              </div>

              {/* Console Status Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-[10px] sm:text-[11px] text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <span className="flex items-center gap-1 text-risk-low font-medium">
                    <span className="size-1.5 rounded-full bg-risk-low animate-ping" /> Live Connected
                  </span>
                  <span>·</span>
                  <span>27 State Registries, e-Courts &amp; RERA</span>
                </div>
                <div className="flex items-center gap-1 font-mono">
                  <span>Latency: ~240ms</span>
                  <span>·</span>
                  <span className="text-primary font-medium">100% Deterministic</span>
                </div>
              </div>
            </form>

            {/* Quick Sample Queries */}
            <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px] border-t border-border pt-3">
              <span className="text-muted-foreground flex items-center gap-1 text-[10px] uppercase font-mono font-semibold">
                <Sparkles className="size-3 text-terracotta" /> Samples:
              </span>
              {activeConfig.samples.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => handleSampleClick(s)}
                  className="rounded-lg border border-border bg-secondary/60 px-2 py-0.5 text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors cursor-pointer text-[10px] sm:text-[11px]"
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Live Multi-Agent Scanning Pipeline */}
            {isScanning && (
              <div className="mt-3.5 p-4 rounded-xl border border-sage/30 bg-sage-soft/30 animate-pulse">
                <div className="flex items-center gap-3">
                  <Loader2 className="size-4 animate-spin text-primary" />
                  <div className="flex-1">
                    <p className="text-xs font-mono font-semibold text-primary">
                      {scanStep === 0 && "1/4 Querying State Revenue & Bhoomi / Bhulekh Land Cadastre..."}
                      {scanStep === 1 && "2/4 Verifying RERA Approvals, Sanction Layouts & Developer Escrow..."}
                      {scanStep === 2 && "3/4 Scanning e-Courts CNR Docket & Sub-Registrar Encumbrance Books..."}
                      {scanStep === 3 && "4/4 Reconciling Records & Synthesising Due Diligence Findings..."}
                    </p>
                    <div className="mt-1.5 h-1.5 w-full bg-border rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all duration-300 rounded-full"
                        style={{ width: `${(scanStep + 1) * 25}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Compact Result Card: Enterprise Due Diligence Pre-Screening Summary */}
            {hasSearched && result && !isScanning && (
              <div className="group/photo relative mt-4 overflow-hidden rounded-xl border border-primary/25 bg-paper p-4 sm:p-4.5 shadow-xs transition-all">
                <BorderBeam size={200} duration={10} colorFrom="oklch(0.38 0.07 145)" colorTo="oklch(0.6 0.125 42)" />
                
                {/* Result Header */}
                <div className="flex flex-col sm:flex-row items-start justify-between gap-4 pb-1">
                  <div className="flex items-start gap-3.5 flex-1 min-w-0">
                    <div className="hidden sm:block shrink-0 overflow-hidden rounded-xl border border-border shadow-xs">
                      <Photo
                        image={result.image}
                        ratio="aspect-[4/3]"
                        className="w-28 sm:w-36 rounded-xl"
                        zoom
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 px-2 py-0.5 font-mono text-[10px] font-bold border border-emerald-500/30">
                          <CheckCircle2 className="size-2.5 text-emerald-600" /> Grounded
                        </span>
                        <span className="font-mono text-[11px] text-muted-foreground truncate">
                          {result.category}
                        </span>
                        <span className="font-mono text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold border border-primary/20">
                          Trust: {result.score}/100
                        </span>
                      </div>
                      <h3 className="font-display mt-1 text-xl font-semibold text-foreground truncate">
                        {result.title}
                      </h3>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground truncate">
                        <MapPin className="size-3 text-terracotta shrink-0" />
                        {result.location}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-1 text-[10px]">
                        <span className="inline-flex items-center gap-1 rounded-md bg-secondary/80 px-1.5 py-0.5 text-muted-foreground border border-border">
                          <span className="size-1.5 rounded-full bg-emerald-500" /> 30-Yr Chain
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-md bg-secondary/80 px-1.5 py-0.5 text-muted-foreground border border-border">
                          <span className="size-1.5 rounded-full bg-emerald-500" /> Nil Lien
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-md bg-secondary/80 px-1.5 py-0.5 text-muted-foreground border border-border">
                          <span className="size-1.5 rounded-full bg-emerald-500" /> RERA Sanction
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={handleCopyRef}
                      title="Copy Reference"
                      className="size-8 rounded-lg border border-border bg-secondary/80 grid place-items-center text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
                    >
                      <Copy className="size-3.5" />
                    </button>
                    {onOpenReport ? (
                      <Button
                        type="button"
                        variant="hero"
                        size="sm"
                        onClick={onOpenReport}
                        className="h-8.5 px-3 text-xs gap-1.5 cursor-pointer rounded-lg"
                      >
                        Open Dossier <ArrowRight className="size-3.5" />
                      </Button>
                    ) : (
                      <Button asChild variant="hero" size="sm" className="h-8.5 px-3 text-xs gap-1.5 rounded-lg">
                        <a href="#workflow">
                          Open Dossier <ArrowRight className="size-3.5" />
                        </a>
                      </Button>
                    )}
                  </div>
                </div>

                {/* Footer metadata */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2.5 text-[10px] text-muted-foreground">
                  <span className="flex items-center gap-1.5 truncate">
                    <ShieldCheck className="size-3 text-primary shrink-0" />
                    Verified against {result.authority}, e-Courts &amp; State Revenue Register.
                  </span>
                  <span className="font-mono text-primary font-medium shrink-0">
                    {result.lastUpdated}
                  </span>
                </div>
              </div>
            )}
          </SpotlightCard>
        </div>

          <p className="mt-3 text-center text-[11px] text-muted-foreground">
            Demonstration mode with indexed representative datasets across major metropolitan regions. Automated searches cross-verify government portal indexes and public land records.
          </p>
        </div>
      </div>
    </section>
  );
}
