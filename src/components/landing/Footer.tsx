import { ArrowUp } from "lucide-react";
import { toast } from "sonner";

import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

// Underline that slides in from the left on hover.
const LINK =
  "bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 text-sm text-foreground/80 transition-[background-size,color] duration-300 hover:bg-[length:100%_1px] hover:text-primary focus-visible:text-primary";

const comingSoon = (label: string) => () =>
  toast(`${label} is being finalised`, {
    description: `Write to ${BRAND.contactEmail} if you need it in the meantime.`,
  });

export function Footer() {
  const columns = [
    {
      title: "Platform",
      links: [
        { label: "Property Search", href: "#search" },
        { label: "Verification Workflow", href: "#workflow" },
        { label: "Due Diligence Checks", href: "#features" },
        { label: "e-Courts Litigation Docket", href: "#features" },
      ],
    },
    {
      title: "Company & Trust",
      links: [
        { label: "About Bhoomi Verify", href: "#main" },
        { label: "Contact Support", href: `mailto:${BRAND.contactEmail}` },
        { label: "Privacy Policy", onClick: comingSoon("Privacy Policy") },
        { label: "Terms of Service", onClick: comingSoon("Terms of Service") },
      ],
    },
  ] as const;

  return (
    <footer className="mt-8 border-t border-border/80 bg-cream-soft/40 py-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-md">
            <Logo />
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Bhoomi Verify is an automated AI property due diligence platform cross-referencing 27 state land
              registries, e-Courts litigation records, and RERA compliance before you buy.
            </p>
            <p className="font-display mt-3 text-base text-primary italic">{BRAND.coreMessage}</p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:gap-12">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="eyebrow text-xs text-muted-foreground">{col.title}</p>
                <ul className="mt-3 space-y-2">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      {"href" in l ? (
                        <a href={l.href} className={LINK}>
                          {l.label}
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={l.onClick}
                          className={cn(LINK, "cursor-pointer text-left")}
                        >
                          {l.label}
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Bhoomi Verify. All rights reserved.</p>
          <p className="max-w-md text-center text-[11px] leading-tight text-muted-foreground/80 sm:text-right">
            Government registry data sourced from public domain SRO, RERA, CERSAI, and e-Courts portals.
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-1.5 self-start transition-colors hover:text-primary sm:self-auto"
          >
            Back to top
            <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
