import { useEffect, useRef, useState, useTransition } from "react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Copy,
  FileSearch,
  Globe2,
  Hash,
  LandPlot,
  Loader2,
  MapPin,
  MapPinned,
  Search,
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
    label: "Project or Society Name",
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
    label: "RERA Registration ID",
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
    samples: [
      "Plot No. 42, Sector 57, Gurugram",
      "Plot 118, BDA Layout 4th Block, Koramangala",
    ],
  },
  {
    id: "khasra",
    label: "Khasra or Survey Number",
    icon: FileSearch,
    placeholder: "Enter Khasra / Survey / Hissa number (e.g. Khasra 214/3, Sy 58)",
    samples: [
      "Khasra 214/3, Devanahalli Hobli",
      "Khasra 142/1 min, Tehsil Sohna",
      "Survey 58, Hissa 3B",
    ],
  },
  {
    id: "district",
    label: "District or Tehsil",
    icon: MapPinned,
    placeholder: "Search by District and Taluk / Tehsil",
    samples: [
      "Bengaluru Urban, Karnataka",
      "Gurugram, Haryana",
      "Gautam Buddha Nagar, UP",
    ],
  },
];

type VerificationChip = {
  label: string;
  tone: "ok" | "warn";
};

type SearchResult = {
  title: string;
  category: string;
  location: string;
  rera: string;
  authority: string;
  lastUpdated: string;
  image: MediaKey;
  score: number;
  checks: VerificationChip[];
};

const SAMPLE_RESULTS_BY_QUERY: Record<string, SearchResult> = {
  // 1. Project / Society Name (4 unique properties & unique building photos)
  "ATS Picturesque Reprieves, Noida": {
    title: "ATS Picturesque Reprieves (Group Housing)",
    category: "Residential Society & Group Housing",
    location: "Plot No. SC-01/A-1, Sector 152, Expressway, Noida, UP",
    rera: "UPRERAPRJ2875 (UP-RERA Registered)",
    authority: "Noida Development Authority",
    lastUpdated: "Synced 15 mins ago",
    image: "atsPicturesque",
    score: 72,
    checks: [
      { label: "30-Yr Chain", tone: "ok" },
      { label: "SBI Mortgage Flag", tone: "warn" },
      { label: "RERA Sanction", tone: "ok" },
    ],
  },
  "Sobha Dream Acres, Bengaluru": {
    title: "Sobha Dream Acres Residential Township",
    category: "Precast Township & Winged Towers",
    location: "Balagere Road, Panathur, Varthur Hobli, Bengaluru",
    rera: "PRM/KA/RERA/1251/446/PR/170915/000181",
    authority: "BBMP & BDA Planning Authority",
    lastUpdated: "Synced 8 mins ago",
    image: "sobhaDreamAcres",
    score: 94,
    checks: [
      { label: "30-Yr Chain Clean", tone: "ok" },
      { label: "Nil CERSAI Lien", tone: "ok" },
      { label: "OC Received (Ph 1–4)", tone: "ok" },
    ],
  },
  "Godrej Woods, Sector 43 Noida": {
    title: "Godrej Woods Parkland Residences",
    category: "Forest-Themed Luxury Group Housing",
    location: "Plot No. GH-01/A, Sector 43, Noida, Uttar Pradesh",
    rera: "UPRERAPRJ704730 (UP-RERA Active)",
    authority: "Noida Development Authority",
    lastUpdated: "Synced 22 mins ago",
    image: "godrejWoods",
    score: 91,
    checks: [
      { label: "Leasehold Chain Clear", tone: "ok" },
      { label: "70% Escrow Compliant", tone: "ok" },
      { label: "Zero e-Courts Stays", tone: "ok" },
    ],
  },
  "DLF The Camellias, Gurugram": {
    title: "DLF The Camellias Golf Residences",
    category: "Ultra-Luxury Super Condominium",
    location: "DLF Phase 5, Golf Course Road, Sector 42, Gurugram",
    rera: "RC/REP/HARERA/GGM/312/2018 (OC Issued)",
    authority: "DTCP Haryana & HARERA",
    lastUpdated: "Synced 12 mins ago",
    image: "dlfCamellias",
    score: 97,
    checks: [
      { label: "Unbroken Freehold", tone: "ok" },
      { label: "Nil Bank Encumbrance", tone: "ok" },
      { label: "Full OC Verified", tone: "ok" },
    ],
  },

  // 2. RERA Registration ID (3 unique properties & unique building photos)
  "UPRERAPRJ2875 (ATS Picturesque Reprieves)": {
    title: "ATS Picturesque Reprieves (UPRERAPRJ2875)",
    category: "UP-RERA Project Due Diligence Dossier",
    location: "Sector 152, Express Zone, Noida, Uttar Pradesh",
    rera: "UPRERAPRJ2875",
    authority: "UP-RERA Regulatory Authority",
    lastUpdated: "Synced from UP-RERA Portal",
    image: "apartment",
    score: 74,
    checks: [
      { label: "G+32 Sanctioned", tone: "ok" },
      { label: "1 HC Suit Indexed", tone: "warn" },
      { label: "Escrow Account Active", tone: "ok" },
    ],
  },
  "UPRERAPRJ2977 (ATS Knightsbridge)": {
    title: "ATS Knightsbridge (UPRERAPRJ2977)",
    category: "Twin-Tower Luxury RERA Dossier",
    location: "Plot No. SC-01/A2, Sector 124, Noida, UP",
    rera: "UPRERAPRJ2977 (UP-RERA Extended)",
    authority: "UP-RERA & Noida Authority",
    lastUpdated: "Synced 18 mins ago",
    image: "atsKnightsbridge",
    score: 83,
    checks: [
      { label: "Sub-Lease Title Clear", tone: "ok" },
      { label: "Timeline Extension", tone: "warn" },
      { label: "Structural NOC Clear", tone: "ok" },
    ],
  },
  "PRM/KA/RERA/1251/446/PR/170915/000234": {
    title: "Prestige Lakeside Habitat (KA-RERA Verified)",
    category: "Karnataka RERA Integrated Township",
    location: "Varthur–Whitefield Main Road, Bengaluru East",
    rera: "PRM/KA/RERA/1251/446/PR/170915/000234",
    authority: "Karnataka RERA & Kaveri 2.0",
    lastUpdated: "Synced 10 mins ago",
    image: "township",
    score: 95,
    checks: [
      { label: "Kaveri Deeds Matched", tone: "ok" },
      { label: "Nil Encumbrance EC", tone: "ok" },
      { label: "Completion Certified", tone: "ok" },
    ],
  },

  // 3. Property Address (3 unique properties & unique building photos)
  "Sy No. 58, Outer Ring Road, Bellandur, Bengaluru": {
    title: "Bellandur Outer Ring Road Parcel",
    category: "Commercial / Mixed Development",
    location: "Outer Ring Road, Bellandur, Bengaluru Urban",
    rera: "Approved Zone R-2 (BBMP Sanctioned)",
    authority: "Bruhat Bengaluru Mahanagara Palike (BBMP)",
    lastUpdated: "Synced 2 hours ago",
    image: "commercial",
    score: 91,
    checks: [
      { label: "Form 15 Nil Lien", tone: "ok" },
      { label: "Khata A Verified", tone: "ok" },
      { label: "Zero Lis Pendens", tone: "ok" },
    ],
  },
  "Sector 57, Golf Course Extension Rd, Gurugram": {
    title: "Sector 57 Urban Corridor Complex",
    category: "Mixed-Use Commercial & Residential Spine",
    location: "Golf Course Extension Rd, Sector 57, Gurugram, Haryana",
    rera: "HRERA-GGM-COR-57/2021",
    authority: "DTCP Haryana & GMDA GIS",
    lastUpdated: "Synced 35 mins ago",
    image: "golfCourseExt",
    score: 89,
    checks: [
      { label: "CLU License Valid", tone: "ok" },
      { label: "EDC/IDC Dues Cleared", tone: "ok" },
      { label: "Fire NOC Active", tone: "ok" },
    ],
  },
  "Baner Pashan Link Road, Pune": {
    title: "Baner–Pashan Greenview Enclave",
    category: "PMC Sanctioned Residential Society",
    location: "Baner Pashan Link Road, Haveli Taluka, Pune",
    rera: "P52100019482 (MahaRERA Audited)",
    authority: "Pune Municipal Corporation & IGR Maharashtra",
    lastUpdated: "Synced 19 mins ago",
    image: "residential",
    score: 93,
    checks: [
      { label: "7/12 Extract Clear", tone: "ok" },
      { label: "IGR Index-II Clean", tone: "ok" },
      { label: "PMC Commencement OK", tone: "ok" },
    ],
  },

  // 4. Plot Number (2 unique properties & unique building photos)
  "Plot No. 42, Sector 57, Gurugram": {
    title: "Plot No. 42 Residential Layout",
    category: "Approved Plotted Development",
    location: "Sector 57, Gurugram, Haryana",
    rera: "HRERA-PKL-GGM-142",
    authority: "DTCP Haryana & HSVP",
    lastUpdated: "Synced today",
    image: "gated",
    score: 98,
    checks: [
      { label: "Conveyance Clear", tone: "ok" },
      { label: "Discharged 2018 Lien", tone: "ok" },
      { label: "Zero Court Disputes", tone: "ok" },
    ],
  },
  "Plot 118, BDA Layout 4th Block, Koramangala": {
    title: "Plot 118, BDA 4th Block Residence",
    category: "BDA Allotted Freehold Residential Plot",
    location: "4th Block, Koramangala, Bengaluru Urban",
    rera: "BDA Allotment No. 118/KB-IV (Freehold)",
    authority: "Bangalore Development Authority (BDA)",
    lastUpdated: "Synced 14 mins ago",
    image: "koramangalaHouse",
    score: 96,
    checks: [
      { label: "1991 BDA Sale Deed", tone: "ok" },
      { label: "Bhoomi / BBMP Khata", tone: "ok" },
      { label: "30-Yr EC Clean", tone: "ok" },
    ],
  },

  // 5. Khasra / Survey Number (3 unique properties & unique parcel photos)
  "Khasra 214/3, Devanahalli Hobli": {
    title: "Khasra 214/3 Cadastral Parcel",
    category: "Agricultural / NA Conversion Applied",
    location: "Devanahalli Hobli, Bengaluru Rural, Karnataka",
    rera: "KH-214/3 (Survey 58)",
    authority: "Karnataka Bhoomi Revenue Department",
    lastUpdated: "Synced 45 mins ago",
    image: "land",
    score: 68,
    checks: [
      { label: "RTC Khata Matched", tone: "ok" },
      { label: "Family Release Pending", tone: "warn" },
      { label: "NA Order Awaited", tone: "warn" },
    ],
  },
  "Khasra 142/1 min, Tehsil Sohna": {
    title: "Khasra 142/1 min Aravalli Foothills Plot",
    category: "DDJAY Plotted Colony Parcel",
    location: "Village Dhunela, Tehsil Sohna, Gurugram, Haryana",
    rera: "Jamabandi 2022-23 · Khewat 88/112",
    authority: "Haryana Jamabandi & DTCP",
    lastUpdated: "Synced 30 mins ago",
    image: "sohnaParcel",
    score: 86,
    checks: [
      { label: "Jamabandi Intkal Clear", tone: "ok" },
      { label: "Aravalli Buffer Check", tone: "warn" },
      { label: "Zero Civil Stays", tone: "ok" },
    ],
  },
  "Survey 58, Hissa 3B": {
    title: "Survey 58, Hissa 3B Corner Land Plot",
    category: "NA Sanctioned Residential Land Plot",
    location: "Hinjewadi Phase II Corridor, Mulshi, Pune",
    rera: "7/12 Satbara · Mutation Entry 4092",
    authority: "Mahabhulekh & PMRDA",
    lastUpdated: "Synced 25 mins ago",
    image: "surveyPlot",
    score: 92,
    checks: [
      { label: "7/12 Mutation Verified", tone: "ok" },
      { label: "Demarcation Map Synced", tone: "ok" },
      { label: "Nil CERSAI Charge", tone: "ok" },
    ],
  },

  // 6. District / Tehsil (3 unique district profiles & unique building photos)
  "Bengaluru Urban, Karnataka": {
    title: "Bengaluru Urban Registry Index",
    category: "Taluk & Kaveri 2.0 SRO Records Search",
    location: "Bengaluru Urban District, Karnataka",
    rera: "KA-RERA & Kaveri 2.0 Connected",
    authority: "Department of Stamps and Registration",
    lastUpdated: "State Portal Live",
    image: "villa",
    score: 95,
    checks: [
      { label: "SRO Index-II Synced", tone: "ok" },
      { label: "Bhoomi RTC Active", tone: "ok" },
      { label: "High Court CIS Live", tone: "ok" },
    ],
  },
  "Gurugram, Haryana": {
    title: "Gurugram & Wazirabad Tehsil Index",
    category: "HRERA & Jamabandi District Ledger",
    location: "Gurugram District, Haryana (NCR)",
    rera: "HARERA Gurugram Live Registry",
    authority: "Haryana Revenue & DTCP Portal",
    lastUpdated: "State Portal Live",
    image: "verifiedHome",
    score: 94,
    checks: [
      { label: "Jamabandi Records Live", tone: "ok" },
      { label: "DTCP License Feed", tone: "ok" },
      { label: "CERSAI Charge Audit", tone: "ok" },
    ],
  },
  "Gautam Buddha Nagar, UP": {
    title: "Gautam Buddha Nagar (Noida) Index",
    category: "UP-RERA & Bhulekh District Registry",
    location: "Noida & Greater Noida Tehsil, Uttar Pradesh",
    rera: "UP-RERA & IGRS UP Connected",
    authority: "IGRS Uttar Pradesh & Noida Authority",
    lastUpdated: "State Portal Live",
    image: "urbanSkyline",
    score: 90,
    checks: [
      { label: "UP Bhulekh RoR Live", tone: "ok" },
      { label: "Authority Lease Index", tone: "ok" },
      { label: "e-Courts CIS 3.0 Sync", tone: "ok" },
    ],
  },
};

const CATEGORY_DEFAULT_SAMPLE: Record<SearchCategory, string> = {
  project: "ATS Picturesque Reprieves, Noida",
  rera: "UPRERAPRJ2875 (ATS Picturesque Reprieves)",
  address: "Sy No. 58, Outer Ring Road, Bellandur, Bengaluru",
  plot: "Plot No. 42, Sector 57, Gurugram",
  khasra: "Khasra 214/3, Devanahalli Hobli",
  district: "Bengaluru Urban, Karnataka",
};

function resolveResultForQuery(rawQuery: string, activeCategory: SearchCategory, region: string): SearchResult {
  const trimmed = rawQuery.trim();
  const exact = SAMPLE_RESULTS_BY_QUERY[trimmed];
  if (exact) return exact;

  const lower = trimmed.toLowerCase();
  if (lower) {
    const matchedKey = Object.keys(SAMPLE_RESULTS_BY_QUERY).find(
      (key) =>
        key.toLowerCase().includes(lower) ||
        lower.includes(key.toLowerCase()) ||
        SAMPLE_RESULTS_BY_QUERY[key]!.title.toLowerCase().includes(lower),
    );
    if (matchedKey) return SAMPLE_RESULTS_BY_QUERY[matchedKey]!;
  }

  const base = SAMPLE_RESULTS_BY_QUERY[CATEGORY_DEFAULT_SAMPLE[activeCategory]]!;
  if (!trimmed) return base;

  return {
    ...base,
    title: trimmed,
    location: region.startsWith("All India") ? base.location : region,
    lastUpdated: "Synced just now",
  };
}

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
  const [selectedRegion, setSelectedRegion] = useState(REGIONS[0]!);
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState(0);
  const [hasSearched, setHasSearched] = useState(true);
  const [result, setResult] = useState<SearchResult>(
    SAMPLE_RESULTS_BY_QUERY["ATS Picturesque Reprieves, Noida"]!,
  );
  const [, startTransition] = useTransition();
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const activeConfig = CATEGORIES.find((c) => c.id === activeCategory) ?? CATEGORIES[0]!;

  const handleCategoryChange = (cat: SearchCategory) => {
    clearTimers();
    setIsScanning(false);
    setActiveCategory(cat);
    const cfg = CATEGORIES.find((c) => c.id === cat);
    const nextQuery = cfg?.samples[0] ?? "";
    setQuery(nextQuery);
    setResult(resolveResultForQuery(nextQuery, cat, selectedRegion));
    setHasSearched(true);
  };

  const executeSearch = (customQuery?: string, delayMs = 950) => {
    const q = customQuery ?? query;
    if (!q.trim()) return;

    clearTimers();
    setIsScanning(true);
    setScanStep(0);

    const stepInterval = Math.floor(delayMs / 4);
    const t1 = window.setTimeout(() => setScanStep(1), stepInterval);
    const t2 = window.setTimeout(() => setScanStep(2), stepInterval * 2);
    const t3 = window.setTimeout(() => setScanStep(3), stepInterval * 3);
    const t4 = window.setTimeout(() => {
      startTransition(() => {
        setIsScanning(false);
        setHasSearched(true);
        setResult(resolveResultForQuery(q, activeCategory, selectedRegion));
      });
    }, delayMs);

    timersRef.current = [t1, t2, t3, t4];
  };

  const handleSampleClick = (sample: string) => {
    setQuery(sample);
    executeSearch(sample, 520);
  };

  const handleCopyRef = () => {
    navigator.clipboard?.writeText(`${result.title} · ${result.rera} · ${result.location}`);
    toast.success("Property reference copied to clipboard");
  };

  return (
    <section id="search" className="relative scroll-mt-20 py-12 sm:py-16 bg-secondary/35 border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Instant Registry Search"
          title="Run a full property check in seconds."
          intro="Search any housing society, land parcel, RERA registration, or layout plot across India to uncover registered ownership, court injunctions, bank loans, and municipal approvals."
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
                      placeholder={activeConfig.placeholder}
                      className="w-full h-11 pl-10 pr-9 rounded-xl border border-border bg-background text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                    {query && (
                      <button
                        type="button"
                        onClick={() => setQuery("")}
                        aria-label="Clear search query"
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
                        <span>Check Property</span>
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
                {activeConfig.samples.map((s) => {
                  const selected = query.trim() === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => handleSampleClick(s)}
                      className={cn(
                        "rounded-lg border px-2 py-0.5 transition-colors cursor-pointer text-[10px] sm:text-[11px]",
                        selected
                          ? "border-primary/50 bg-primary/10 text-primary font-medium"
                          : "border-border bg-secondary/60 text-muted-foreground hover:text-primary hover:border-primary/40",
                      )}
                    >
                      {s}
                    </button>
                  );
                })}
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
              {hasSearched && !isScanning && (
                <div
                  key={result.title}
                  className="group/photo relative mt-4 overflow-hidden rounded-xl border border-primary/25 bg-paper p-4 sm:p-4.5 shadow-xs transition-all animate-in fade-in duration-300"
                >
                  <BorderBeam size={200} duration={10} colorFrom="oklch(0.38 0.07 145)" colorTo="oklch(0.6 0.125 42)" />

                  {/* Result Header */}
                  <div className="flex flex-col sm:flex-row items-start justify-between gap-4 pb-1">
                    <div className="flex items-start gap-3.5 flex-1 min-w-0 w-full">
                      <div className="shrink-0 overflow-hidden rounded-xl border border-border shadow-xs">
                        <Photo
                          image={result.image}
                          ratio="aspect-[4/3]"
                          className="w-24 sm:w-36 rounded-xl"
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
                        <h3 className="font-display mt-1 text-lg sm:text-xl font-semibold text-foreground truncate">
                          {result.title}
                        </h3>
                        <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground truncate">
                          <MapPin className="size-3 text-terracotta shrink-0" />
                          {result.location}
                        </p>

                        <div className="mt-2 flex flex-wrap items-center gap-1 text-[10px]">
                          {result.checks.map((check) => (
                            <span
                              key={check.label}
                              className="inline-flex items-center gap-1 rounded-md bg-secondary/80 px-1.5 py-0.5 text-muted-foreground border border-border"
                            >
                              <span
                                className={cn(
                                  "size-1.5 rounded-full",
                                  check.tone === "ok" ? "bg-emerald-500" : "bg-amber-500",
                                )}
                              />
                              {check.label}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                      <button
                        type="button"
                        onClick={handleCopyRef}
                        title="Copy Reference"
                        aria-label="Copy property reference"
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
