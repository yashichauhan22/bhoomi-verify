import { ShieldCheck, Database, Scale, Landmark, FileText, CheckCircle2 } from "lucide-react";

const REGISTRIES = [
  { name: "UP Bhulekh (Land Records)", state: "Uttar Pradesh", type: "RoR & Jamabandi extracts", icon: Database },
  { name: "e-Courts CIS 3.0 (HC & District)", state: "Pan-India", type: "Civil & criminal litigation dockets", icon: Scale },
  { name: "UP-RERA Project Dossiers", state: "Uttar Pradesh", type: "Developer & project compliance", icon: ShieldCheck },
  { name: "CERSAI Encumbrance Registry", state: "National (DFS)", type: "Equitable bank mortgages & charges", icon: Landmark },
  { name: "Delhi High Court Electronic Registry", state: "NCT Delhi", type: "Writ petitions & commercial suits", icon: Scale },
  { name: "Karnataka Bhoomi & Kaveri 2.0", state: "Karnataka", type: "RTC mutation & Sub-Registrar deeds", icon: FileText },
  { name: "MahaRERA & IGR Maharashtra", state: "Maharashtra", type: "Title chain & completion certificates", icon: ShieldCheck },
  { name: "Telangana Dharani Integrated Portal", state: "Telangana", type: "Cadastral & land ownership records", icon: Database },
  { name: "Noida & Greater Noida Masterplan GIS", state: "NCR", type: "Zoning & layout sanctions", icon: Landmark },
  { name: "West Bengal BanglarBhumi", state: "West Bengal", type: "Khatian & plot ledger records", icon: Database },
  { name: "DTCP Haryana & HRERA", state: "Haryana", type: "Licensing & colony approvals", icon: ShieldCheck },
  { name: "Sub-Registrar Office (SRO) Index-II", state: "Multi-State", type: "30-Year registered encumbrances", icon: FileText },
];

export function RegistryMarquee() {
  return (
    <div className="relative w-full overflow-hidden border-y border-border bg-secondary/40 py-3.5" aria-hidden="true">
      {/* Soft gradient edge fade */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-background to-transparent" />

      <div className="animate-marquee flex items-center gap-8">
        {/* Double the list for seamless continuous loop */}
        {[...REGISTRIES, ...REGISTRIES].map((reg, idx) => {
          const Icon = reg.icon;
          return (
            <div
              key={`${reg.name}-${idx}`}
              className="flex shrink-0 items-center gap-2.5 rounded-full border border-border/70 bg-paper/90 px-3.5 py-1.5 shadow-sm transition-colors hover:border-primary/40"
            >
              <span className="relative flex size-2 shrink-0">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-risk-low opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-risk-low" />
              </span>
              <Icon className="size-3.5 text-primary" />
              <span className="font-medium text-xs text-foreground">{reg.name}</span>
              <span className="text-[11px] text-muted-foreground">· {reg.type}</span>
              <span className="rounded bg-secondary px-1.5 py-0.5 font-mono text-[9px] text-muted-foreground uppercase">
                {reg.state}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
