/**
 * Every image on the landing page comes from here. To use real photography, drop the file into
 * `public/images/` and change the `src` — the alt text, ratios and animation all carry over.
 */
export const MEDIA = {
  land: {
    src: "/images/land-parcel.jpg",
    alt: "Aerial drone perspective of surveyed land parcels and cadastral boundaries",
  },
  residential: {
    src: "/images/housing-society.jpg",
    alt: "Modern residential housing society complex with landscaped community gardens",
  },
  society: {
    src: "/images/society-complex.jpg",
    alt: "Multi-tower high-rise residential housing society complex with manicured courtyards",
  },
  apartment: {
    src: "/images/apartment-facade.jpg",
    alt: "Multi-story residential society apartment building with modern balconies",
  },
  societyLayout: {
    src: "/images/society-layout.jpg",
    alt: "High-rise housing society towers surrounding central clubhouse and podium",
  },
  condo: {
    src: "/images/society-condo.jpg",
    alt: "Contemporary luxury high-rise condominium society towers",
  },
  gated: {
    src: "/images/society-gate.jpg",
    alt: "Gated residential community and private housing society entrance",
  },
  township: {
    src: "/images/township-aerial.jpg",
    alt: "Planned master residential township with integrated high-rise towers and road network",
  },
  villa: {
    src: "/images/villa-society.jpg",
    alt: "Gated luxury residential villa community with landscaped avenues",
  },
  clubhouse: {
    src: "/images/society-clubhouse.jpg",
    alt: "Modern residential society clubhouse, recreational facilities and amenities",
  },
  urbanHighrise: {
    src: "/images/urban-highrise.jpg",
    alt: "Contemporary high-rise residential glass and concrete architectural towers",
  },
  commercial: {
    src: "/images/commercial.jpg",
    alt: "Modern glass corporate office tower and commercial mixed-use complex",
  },
  documents: {
    src: "/images/documents.jpg",
    alt: "Official registered sale deeds, society conveyance papers, and legal covenants",
  },
  inspection: {
    src: "/images/site-inspection.jpg",
    alt: "Site engineer and survey inspector auditing structural setbacks and physical boundaries",
  },
  blueprint: {
    src: "/images/architecture.jpg",
    alt: "Architectural floor plan, municipal sanction drawings, and dimension markers",
  },
  verified: {
    src: "/images/society-clubhouse.jpg",
    alt: "Verified residential housing society with cleared RERA compliance and title dossier",
  },
  heroSurvey: {
    src: "/images/township-aerial.jpg",
    alt: "Aerial urban landscape showing masterplan zoning and infrastructure development",
  },
  legal: {
    src: "/images/deed-legal.jpg",
    alt: "Legal title verification and court docket examination",
  },
  courtLitigation: {
    src: "/images/court-litigation.jpg",
    alt: "Indian High Court civil petition docket with official registry stamps and CNR case filing",
  },
  encumbranceAudit: {
    src: "/images/encumbrance-audit.jpg",
    alt: "SRO Form-15 Encumbrance Certificate with Sub-Registrar seal and mortgage cleared stamp",
  },
  reportDossier: {
    src: "/images/report-dossier.jpg",
    alt: "Executive legal property due diligence dossier binder with gold certified verification seal",
  },
  officer: {
    src: "/images/officer-inspector.jpg",
    alt: "Officer Alok, mature senior property due diligence and court inspection officer (age 35)",
  },
} as const;

export type MediaKey = keyof typeof MEDIA;
