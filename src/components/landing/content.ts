import {
  AlertTriangle,
  Ban,
  BadgeCheck,
  Building2,
  Calendar,
  CheckCircle2,
  Database,
  FileCheck2,
  FileSearch,
  FileSpreadsheet,
  FileStack,
  FileWarning,
  Gavel,
  GitCompareArrows,
  HandCoins,
  KeyRound,
  LandPlot,
  Layers3,
  Link2,
  MapPinned,
  Network,
  ScanText,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Stamp,
  type LucideIcon,
} from "lucide-react";

export type Agent = {
  id: string;
  index: string;
  icon: LucideIcon;
  name: string;
  short: string;
  line: string;
  purpose: string;
  checks: string[];
};

/** The nine specialised subagents of the proposed architecture. */
export const AGENTS: Agent[] = [
  {
    id: "identification",
    index: "01",
    icon: MapPinned,
    name: "Property Identification",
    short: "Identification",
    line: "Pins down exactly which property is being investigated.",
    purpose:
      "Normalises the address and location, extracts identifiers and resolves mismatches between survey, khasra and property IDs.",
    checks: ["Address normalisation", "Identifier extraction", "Mismatch resolution"],
  },
  {
    id: "ownership",
    index: "02",
    icon: KeyRound,
    name: "Ownership & Title",
    short: "Ownership",
    line: "Reconstructs who has owned the property, and when.",
    purpose:
      "Traces current and previous owners, rebuilds the title chain and flags ownership gaps or conflicting claims.",
    checks: ["Title chain", "Ownership gaps", "Conflicting claims"],
  },
  {
    id: "land",
    index: "03",
    icon: LandPlot,
    name: "Land Records & Land Use",
    short: "Land Records",
    line: "Reads official land records, classification and zoning.",
    purpose:
      "Checks land area, survey and khasra details, land classification, zoning, permitted use and restrictions.",
    checks: ["Area & survey data", "Land classification", "Zoning & restrictions"],
  },
  {
    id: "registration",
    index: "04",
    icon: Stamp,
    name: "Registration & Encumbrance",
    short: "Encumbrance",
    line: "Surfaces deeds, mortgages, liens and recorded claims.",
    purpose:
      "Investigates registered transactions, mortgages, charges, attachments and other claims recorded against the property.",
    checks: ["Registered deeds", "Mortgages & liens", "Attachments"],
  },
  {
    id: "litigation",
    index: "05",
    icon: Gavel,
    name: "Litigation",
    short: "Litigation",
    line: "Looks for court cases tied to the property or its parties.",
    purpose:
      "Searches for potentially relevant disputes, judgments and orders involving the property or associated parties.",
    checks: ["Court cases", "Judgments & orders", "Party-linked disputes"],
  },
  {
    id: "regulatory",
    index: "06",
    icon: BadgeCheck,
    name: "Project & Regulatory Compliance",
    short: "Compliance",
    line: "Checks RERA registration and project compliance.",
    purpose:
      "Verifies RERA registration, promoter details, project information and other applicable regulatory requirements.",
    checks: ["RERA registration", "Promoter details", "Project approvals"],
  },
  {
    id: "municipal",
    index: "07",
    icon: Building2,
    name: "Municipal & Tax",
    short: "Municipal",
    line: "Reviews municipal records, property tax and dues.",
    purpose:
      "Investigates municipal property records, property-tax status, outstanding dues and no-dues information where available.",
    checks: ["Municipal records", "Property tax", "Outstanding dues"],
  },
  {
    id: "documents",
    index: "08",
    icon: ScanText,
    name: "Document Intelligence",
    short: "Documents",
    line: "Reads documents so nothing in the fine print is missed.",
    purpose:
      "Uses OCR and document intelligence to extract names, dates, identifiers, clauses and ownership details from documents.",
    checks: ["OCR extraction", "Clause detection", "Identifier matching"],
  },
  {
    id: "risk",
    index: "09",
    icon: GitCompareArrows,
    name: "Cross-Verification & Risk",
    short: "Cross-Check",
    line: "Compares every finding and categorises the risk.",
    purpose:
      "Collects findings from every agent, compares sources, detects contradictions, flags missing evidence and categorises risk.",
    checks: ["Source comparison", "Contradiction detection", "Risk categorisation"],
  },
];

export type Problem = { icon: LucideIcon; title: string; body: string; tone: "high" | "moderate" };

export const PROBLEMS: Problem[] = [
  {
    icon: Scale,
    title: "Disputed or unclear ownership",
    body: "Gaps in the chain of owners, or several parties claiming the same land, can leave your title open to challenge.",
    tone: "high",
  },
  {
    icon: FileWarning,
    title: "Fake or mismatched documents",
    body: "Forged papers, or an area, boundary or identifier that differs from the official record, are hard to spot without cross-checking.",
    tone: "high",
  },
  {
    icon: HandCoins,
    title: "Hidden liabilities",
    body: "Undisclosed mortgages, liens and unpaid municipal dues can pass to you along with the property.",
    tone: "moderate",
  },
  {
    icon: Gavel,
    title: "Pending litigation",
    body: "An unresolved court case can freeze a sale or overturn it later.",
    tone: "high",
  },
  {
    icon: Ban,
    title: "Land-use restrictions",
    body: "Zoning or classification may not allow what you plan to build.",
    tone: "moderate",
  },
  {
    icon: AlertTriangle,
    title: "Regulatory non-compliance",
    body: "Unregistered projects and missing approvals put your investment at risk.",
    tone: "high",
  },
];

export const STEPS = [
  {
    icon: FileSearch,
    image: "documents",
    title: "Enter Property Details",
    body: "Provide an address, plot number, khasra number, survey number, or upload relevant documents.",
    meta: "Address · Khasra · Survey · PDFs",
  },
  {
    icon: Network,
    image: "inspection",
    title: "AI-Powered Investigation",
    body: "The Main Deep Agent coordinates specialised agents to investigate available property records and documents.",
    meta: "9 specialised agents",
  },
  {
    icon: GitCompareArrows,
    image: "blueprint",
    title: "Cross-Verification & Risk Analysis",
    body: "Findings are compared across sources to identify discrepancies, missing records and potential legal risks.",
    meta: "Contradictions · Gaps · Risks",
  },
  {
    icon: Layers3,
    image: "verified",
    title: "Get Your Due Diligence Report",
    body: "Receive one consolidated report with findings, supporting evidence, risk indicators and an overall assessment.",
    meta: "Evidence-referenced",
  },
] as const;

export const DIFFERENTIATORS = [
  {
    icon: Network,
    title: "Multi-agent investigation",
    body: "Nine specialised agents, each focused on one dimension of the property — from ownership and land records to litigation and compliance — coordinated by a single Main Deep Agent.",
  },
  {
    icon: ScanText,
    title: "Automated document intelligence",
    body: "OCR reads sale deeds, mutation records and agreements to extract names, dates and clauses.",
  },
  {
    icon: Link2,
    title: "Ownership-chain analysis",
    body: "Rebuilds the title chain link by link and highlights where it breaks.",
  },
  {
    icon: GitCompareArrows,
    title: "Cross-source comparison",
    body: "A name on a deed is compared with the land record, the tax record and the registry.",
  },
  {
    icon: FileSearch,
    title: "Evidence-backed reporting",
    body: "One clear report instead of a dozen offices and portals. Every finding points to its source and separates verified facts from unresolved or unavailable information.",
  },
] as const;

export type WorkflowStage = {
  step: number;
  title: string;
  icon: LucideIcon;
  description: string;
  badge: string;
  output: string;
};

/** The 7 sequential investigation stages */
export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    step: 1,
    title: "Property Identification",
    icon: MapPinned,
    description:
      "Normalises the address, resolves survey & khasra numbers, and establishes exact GIS cadastral coordinates across official land revenue maps.",
    badge: "Input Resolution",
    output: "Standardised Parcel ID & Boundaries",
  },
  {
    step: 2,
    title: "Document Collection",
    icon: FileStack,
    description:
      "Gathers available title deeds, mutation extracts, encumbrance certificates (EC), land records (RTC/Jamabandi), and RERA filings.",
    badge: "Multi-Source Intake",
    output: "14 Registered Documents Collected",
  },
  {
    step: 3,
    title: "AI-Powered Document Extraction",
    icon: ScanText,
    description:
      "Computer vision and NLP extract party names, schedules, property bounds, consideration amounts, dates, and official SRO registration stamps.",
    badge: "Document OCR",
    output: "Extracted Legal Metadata & Clauses",
  },
  {
    step: 4,
    title: "Ownership Verification",
    icon: KeyRound,
    description:
      "Reconstructs the chain of title link-by-link from the original grant to the current recorded owner, checking mutation continuity.",
    badge: "Title Chain",
    output: "30-Year Continuous Succession Traced",
  },
  {
    step: 5,
    title: "Cross-Verification of Records",
    icon: GitCompareArrows,
    description:
      "Compares deed declarations against state land registries, civil court case registries, municipal tax receipts, and RERA approval files.",
    badge: "Multi-Source Audit",
    output: "Discrepancy & Contradiction Detection",
  },
  {
    step: 6,
    title: "Risk Assessment",
    icon: ShieldAlert,
    description:
      "Categorises legal risk into clear tiers (Verified, Needs Review, High Risk) and flags unreleased mortgages, missing NOCs, or boundary discrepancies.",
    badge: "Risk Categorisation",
    output: "Prioritised Risk Matrix & Indicators",
  },
  {
    step: 7,
    title: "Comprehensive Due Diligence Report",
    icon: FileCheck2,
    description:
      "Synthesises all agent findings into a structured, evidence-backed report with complete document references, timelines, and actionable observations.",
    badge: "Consolidated Output",
    output: "Final Due Diligence Dossier (PDF/Web)",
  },
];

export type OwnershipRecord = {
  id: string;
  year: string;
  period: string;
  type: string;
  owner: string;
  status: "verified" | "flagged" | "review";
  deedNo: string;
  sro: string;
  area: string;
  khasra: string;
  notes: string;
  documents: string[];
  discrepancy?: string;
};

export const OWNERSHIP_TIMELINE: OwnershipRecord[] = [
  {
    id: "rec-1",
    year: "1994",
    period: "1994 – 2003",
    type: "Original Allotment / Grant",
    owner: "Subhash Chandra Rao (Original Allottee)",
    status: "verified",
    deedNo: "Grant Certificate No. 412/1994",
    sro: "Tahsildar Devanahalli",
    area: "0.42 Ha (1.038 Acres)",
    khasra: "Survey 58, Hissa 3 (KH-214)",
    notes: "Government revenue grant under Form-10; mutation registered in Jamabandi register.",
    documents: ["Form-10 Grant Sanad (1994)", "Mutation Register Extract MR-12/1994"],
  },
  {
    id: "rec-2",
    year: "2003",
    period: "2003 – 2012",
    type: "Registered Absolute Sale Deed",
    owner: "K. R. Venugopal & Lalitha Venugopal (Joint)",
    status: "verified",
    deedNo: "Doc No. 1842/2003, Book-I, Vol 412",
    sro: "Sub-Registrar Devanahalli",
    area: "0.42 Ha (1.038 Acres)",
    khasra: "Survey 58, Hissa 3 (KH-214/3)",
    notes: "Full sale consideration paid; legal heirs signed as consenting witnesses.",
    documents: ["Sale Deed 1842/2003", "Khata Certificate 2003", "Encumbrance Certificate (1994-2003)"],
  },
  {
    id: "rec-3",
    year: "2012",
    period: "2012 – 2019",
    type: "Partition & Inheritance Release",
    owner: "Suresh Venugopal (Sole Surviving Heir)",
    status: "review",
    deedNo: "Release Deed No. 3401/2012",
    sro: "Sub-Registrar Bengaluru Rural",
    area: "0.42 Ha (1.038 Acres)",
    khasra: "Survey 58, Hissa 3",
    notes:
      "Recorded transfer on death of joint owner. Minor child's release deed signed by guardian without explicit court permission note.",
    documents: ["Release Deed 3401/2012", "Legal Heirship Certificate", "Mutation Entry M-44/2012"],
    discrepancy: "Missing court permission certificate for minor coparcener in 2012 release deed.",
  },
  {
    id: "rec-4",
    year: "2019",
    period: "2019 – Present",
    type: "Current Recorded Owner (Sale Deed)",
    owner: "Anand R. Verma (Current Recorded Title)",
    status: "verified",
    deedNo: "Doc No. 6712/2019, Book-I, CD No. 104",
    sro: "Sub-Registrar Bengaluru Urban",
    area: "0.42 Ha (4,560 Sq Ft converted portion)",
    khasra: "Survey 58/3, Plot 214/3",
    notes:
      "Conveyance deed executed with biometric registration. Khata transferred under e-Aasthi ID KA-BLR-2019-9941.",
    documents: ["Sale Deed 6712/2019", "E-Khata Extract 2019", "Latest Tax Paid Receipt (2024-25)"],
  },
];

export type LitigationCase = {
  id: string;
  cnr: string;
  caseTitle: string;
  courtName: string;
  judge?: string;
  caseType?: string;
  caseYear?: number;
  petitioner: string;
  respondent: string;
  decisionDate: string;
  disposalNature?: string;
  matchStatus: "CONFIRMED_EXACT" | "HIGH_CONFIDENCE";
  matchConfidence: number;
  evidenceSummary: string;
  pdfUrl?: string;
  relevanceCategory: string;
};

export const REAL_LITIGATION_CASES: LitigationCase[] = [
  {
    id: "case-dlhc-01",
    cnr: "DLHC010062892023",
    caseTitle: "ADITYA BIRLA FINANCE LIMITED & ANR. Vs ATS HOUSING PRIVATE LIMITED & ORS.",
    courtName: "High Court of Delhi",
    judge: "HON'BLE MR. JUSTICE JASMEET SINGH",
    caseType: "O.M.P.(I) (COMM.)",
    caseYear: 2023,
    petitioner: "Aditya Birla Finance Limited & Anr.",
    respondent: "ATS Housing Private Limited & Ors.",
    decisionDate: "02-02-2024",
    disposalNature: "Interim Order · High Court",
    matchStatus: "HIGH_CONFIDENCE",
    matchConfidence: 1.0,
    evidenceSummary:
      "Exact match between promoter 'ATS Housing Private Limited' and court case party; commercial financing dispute regarding credit facilities; verify if charge is registered against project UPRERAPRJ2875.",
    pdfUrl:
      "https://judgments.ecourts.gov.in/pdfsearch/court/cnrorders/dhcdb/orders/DLHC010062892023_1_2024-02-02.pdf",
    relevanceCategory: "Promoter Financial Liability",
  },
  {
    id: "case-dlhc-02",
    cnr: "DLHC010473032022",
    caseTitle: "ARB.P./1432/2022 of ADO INDIA PVT. LTD. Vs ATS HOUSING PRIVATE LIMITED",
    courtName: "High Court of Delhi",
    judge: "HON'BLE MR. JUSTICE CHANDRA DHARI SINGH",
    caseType: "Arbitration Petition (ARB.P.)",
    caseYear: 2022,
    petitioner: "ADO India Pvt. Ltd.",
    respondent: "ATS Housing Private Limited",
    decisionDate: "24-03-2023",
    disposalNature: "Commercial Disposal",
    matchStatus: "CONFIRMED_EXACT",
    matchConfidence: 1.0,
    evidenceSummary:
      "Commercial arbitration with contractor regarding construction milestone claims; no specific property attachment or lien registered against Sector 152.",
    pdfUrl:
      "https://judgments.ecourts.gov.in/pdfsearch/court/cnrorders/dhcdb/orders/DLHC010473032022_1_2023-03-24.pdf",
    relevanceCategory: "Contractor Dispute",
  },
  {
    id: "case-uphc-01",
    cnr: "UPHC011478302023",
    caseTitle: "WRIC/21917/2023 of ADTIYA BIRLA FINANCE LIMITED Vs M/S ATS HOUSING PRIVATE LIMITED AND 3 OTHERS",
    courtName: "Allahabad High Court",
    caseType: "Writ Petition (Civil - WRIC)",
    caseYear: 2023,
    petitioner: "Aditya Birla Finance Limited",
    respondent: "M/S ATS Housing Private Limited and 3 Others",
    decisionDate: "01-08-2023",
    disposalNature: "DISMISSED AS INFRUCTUOUS",
    matchStatus: "HIGH_CONFIDENCE",
    matchConfidence: 0.85,
    evidenceSummary:
      "Petitioner is a financial entity (Aditya Birla Finance Limited); writ petition dismissed as infructuous following party settlement in Delhi High Court proceedings.",
    pdfUrl:
      "https://judgments.ecourts.gov.in/pdfsearch/court/cnrorders/cisdb_16012018/orders/UPHC011478302023_1_2023-08-02.pdf",
    relevanceCategory: "Settled Writ Petition",
  },
  {
    id: "case-dlhc-03",
    cnr: "DLHC010270062022",
    caseTitle: "M/S BBR (INDIA) PRIVATE LIMITED Vs M/S ATS HOUSING PRIVATE LIMITED",
    courtName: "High Court of Delhi",
    judge: "HON'BLE MR. JUSTICE ANUP JAIRAM BHAMBHANI",
    caseType: "O.M.P.(COMM)",
    caseYear: 2022,
    petitioner: "M/S BBR (India) Private Limited",
    respondent: "M/S ATS Housing Private Limited",
    decisionDate: "18-10-2022",
    disposalNature: "Disposed upon Settlement",
    matchStatus: "CONFIRMED_EXACT",
    matchConfidence: 1.0,
    evidenceSummary:
      "Pre-cast engineering subcontract dispute resolved through mediation; recorded clearance entered in SRO ledger.",
    pdfUrl:
      "https://judgments.ecourts.gov.in/pdfsearch/court/cnrorders/dhcdb/orders/DLHC010270062022_1_2022-10-18.pdf",
    relevanceCategory: "Engineering Subcontract",
  },
];

export type TrackedProject = {
  reraNumber: string;
  projectName: string;
  promoter: string;
  location: string;
  district: string;
  status: "Active" | "Completed" | "Under Review";
  litigationMatches: number;
  municipalStatus: string;
  landArea: string;
};

export const REAL_TRACKED_PROJECTS: TrackedProject[] = [
  {
    reraNumber: "UPRERAPRJ2875",
    projectName: "ATS Picturesque Reprieves (Phase-1)",
    promoter: "ATS Housing Private Limited",
    location: "Plot No. SC-01/A-1, Sector 152",
    district: "Gautam Buddha Nagar, Noida",
    status: "Active",
    litigationMatches: 4,
    municipalStatus: "Noida Authority Sanctioned",
    landArea: "125,480 sq m (31 Acres)",
  },
  {
    reraNumber: "UPRERAPRJ2977",
    projectName: "ATS Knightsbridge",
    promoter: "ATS Infrastructure Limited",
    location: "Plot No. A-01, Sector 124",
    district: "Gautam Buddha Nagar, Noida",
    status: "Completed",
    litigationMatches: 2,
    municipalStatus: "Partial Occupancy Certificate",
    landArea: "24,800 sq m (6.12 Acres)",
  },
  {
    reraNumber: "UPRERAPRJ7214",
    projectName: "Godrej Woods (Phase-2)",
    promoter: "Godrej Palm Retreat Pvt Ltd",
    location: "Plot No. GH-01, Sector 43",
    district: "Gautam Buddha Nagar, Noida",
    status: "Active",
    litigationMatches: 0,
    municipalStatus: "Noida Authority Approved",
    landArea: "44,515 sq m (11 Acres)",
  },
  {
    reraNumber: "UPRERAPRJ4281",
    projectName: "Supertech Capetown",
    promoter: "Supertech Realtors Private Limited",
    location: "Plot No. GH-01/A, Sector 74",
    district: "Gautam Buddha Nagar, Noida",
    status: "Under Review",
    litigationMatches: 12,
    municipalStatus: "Dues Pending / NCLT Restructuring",
    landArea: "141,643 sq m (35 Acres)",
  },
];

