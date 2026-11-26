import { useEffect, useState, type CSSProperties } from "react";
import {
  AlertTriangle,
  Building2,
  Check,
  Circle,
  FileCheck,
  Gavel,
  KeyRound,
  LandPlot,
  Loader2,
  ShieldAlert,
  ShieldCheck,
  Stamp,
  type LucideIcon,
} from "lucide-react";

import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";
import { BorderBeam } from "./BorderBeam";
import { Photo } from "./Photo";

type Row = {
  icon: LucideIcon;
  label: string;
  running: string;
  done: string;
  tone: "ok" | "flag";
};

const ROWS: Row[] = [
  {
    icon: KeyRound,
    label: "Ownership & Title",
    running: "Tracing owners…",
    done: "4 links traced",
    tone: "ok",
  },
  {
    icon: LandPlot,
    label: "Land Records",
    running: "Comparing records…",
    done: "Area matches",
    tone: "ok",
  },
  {
    icon: Stamp,
    label: "Encumbrance",
    running: "Reading deeds…",
    done: "1 charge found",
    tone: "flag",
  },
  {
    icon: Gavel,
    label: "Litigation",
    running: "Searching courts…",
    done: "No cases matched",
    tone: "ok",
  },
];

const STEP_MS = 1700;
// Phases 0-3 run each agent in turn, 4 shows everything finished, 5 holds before looping.
const LAST_PHASE = 5;

/**
 * Illustrative hero composition: the parcel map, agents completing their checks in turn and a
 * report summary. The loop only runs while on screen and settles to a static state for
 * visitors who prefer reduced motion.
 */
export function HeroVisual() {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>({ once: false, threshold: 0.3 });
  const [phase, setPhase] = useState(0);
  const [viewMode, setViewMode] = useState<"society" | "cadastral">("society");

  useEffect(() => {
    if (reduced || !inView) return;
    const id = window.setInterval(() => setPhase((p) => (p >= LAST_PHASE ? 0 : p + 1)), STEP_MS);
    return () => window.clearInterval(id);
  }, [reduced, inView]);

  const shown = reduced ? 3 : phase;
  const progress = Math.min(shown, 4) / 4;

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[560px]" aria-hidden>
      {/* Main investigation card */}
      <div className="group/photo relative overflow-hidden rounded-3xl border border-border bg-paper shadow-float">
        <BorderBeam size={280} duration={12} delay={0} colorFrom="oklch(0.38 0.07 145)" colorTo="oklch(0.6 0.125 42)" />
        <div className="relative flex items-center justify-between px-5 py-3.5">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-terracotta" />
            <span className="eyebrow text-muted-foreground">
              {viewMode === "society" ? "Housing Society Audit" : "Cadastral Land Audit"}
            </span>
          </div>

          {/* Toggle between Society Building and Cadastral Map */}
          <div className="flex items-center rounded-lg border border-border bg-secondary/80 p-0.5 text-[10px]">
            <button
              type="button"
              onClick={() => setViewMode("society")}
              className={cn(
                "flex items-center gap-1 rounded-md px-2 py-0.5 font-medium transition-all cursor-pointer",
                viewMode === "society"
                  ? "bg-paper text-primary shadow-xs font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Building2 className="size-3" /> Society Building
            </button>
            <button
              type="button"
              onClick={() => setViewMode("cadastral")}
              className={cn(
                "flex items-center gap-1 rounded-md px-2 py-0.5 font-medium transition-all cursor-pointer",
                viewMode === "cadastral"
                  ? "bg-paper text-primary shadow-xs font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <LandPlot className="size-3" /> Cadastre
            </button>
          </div>

          <span className="absolute inset-x-0 bottom-0 h-px bg-border" />
          <span
            className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-primary transition-transform duration-700 ease-out"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>

        {/* Real Society Building Photography or Land Cadastre with scanning HUD */}
        <Photo
          image={viewMode === "society" ? "society" : "land"}
          decorative
          ratio="aspect-[16/10]"
          priority
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[15%] bg-gradient-to-b from-transparent via-sage-soft/60 to-transparent animate-scan" />
          
          {/* Cadastral Radar HUD (MotionSites style) */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-40">
            <div className="relative size-52 rounded-full border border-sage/60">
              <div className="absolute inset-4 rounded-full border border-dashed border-sage/40 animate-spin-slow" />
              {/* Radar beam line */}
              <div className="absolute top-1/2 left-1/2 h-[1px] w-24 origin-left bg-gradient-to-r from-terracotta to-transparent animate-radar" />
            </div>
          </div>

          {/* Survey coordinate crosshair */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute top-1/2 left-0 right-0 h-px bg-white/20" />
            <div className="absolute top-0 bottom-0 left-1/2 w-px bg-white/20" />
          </div>

          {/* Pulse on Tower A / Primary Target */}
          <span
            className="absolute size-14 -translate-x-1/2 -translate-y-1/2 rounded-full border border-terracotta/80 animate-pulse-ring"
            style={{ left: viewMode === "society" ? "48%" : "46%", top: viewMode === "society" ? "44%" : "52%" }}
          />
          <span
            className="absolute size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-terracotta shadow-[0_0_14px_oklch(0.6_0.125_42)]"
            style={{ left: viewMode === "society" ? "48%" : "46%", top: viewMode === "society" ? "44%" : "52%" }}
          />

          {/* Secondary Marker on Clubhouse / Setback */}
          <span
            className="absolute size-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/60 animate-pulse-ring"
            style={{ left: viewMode === "society" ? "72%" : "68%", top: viewMode === "society" ? "62%" : "38%", animationDelay: "1.4s" }}
          />
          <span
            className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary"
            style={{ left: viewMode === "society" ? "72%" : "68%", top: viewMode === "society" ? "62%" : "38%" }}
          />

          {/* Real-time scan HUD indicator */}
          <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full border border-border/80 bg-paper/95 px-3 py-1 font-mono text-[10px] text-foreground shadow-sm backdrop-blur-md">
            <span className="size-2 rounded-full bg-risk-low animate-ping" />
            <span>
              {viewMode === "society" ? "TOWERS 1-11 · RERA AUDITED" : "GEO-VERIFIED · 28.4975° N"}
            </span>
          </div>

          <span className="absolute left-3 bottom-3 rounded-lg border border-border bg-paper/95 px-3 py-1.5 font-mono text-[11px] text-foreground shadow-sm backdrop-blur">
            {viewMode === "society" ? (
              <>
                <span className="font-semibold text-primary">ATS Picturesque Reprieves</span> · 11 Towers (G+32) · Noida Sec 152
              </>
            ) : (
              <>
                <span className="font-semibold text-primary">PLOT 214/3</span> · 0.42 Hectares · RoR Clear
              </>
            )}
          </span>
        </Photo>

        {/* Agent checks */}
        <ul className="divide-y divide-border">
          {ROWS.map(({ icon: Icon, label, running, done, tone }, i) => {
            const state = i < shown ? "done" : i === shown ? "running" : "queued";
            return (
              <li key={label} className="flex items-center gap-3 px-5 py-3">
                <span
                  className={cn(
                    "grid size-8 place-items-center rounded-lg transition-colors duration-500",
                    state === "queued"
                      ? "bg-muted text-muted-foreground"
                      : "bg-secondary text-primary",
                  )}
                >
                  <Icon className="size-4" />
                </span>
                <span className="flex-1 text-sm font-medium text-foreground">{label}</span>
                <span
                  className={cn(
                    "inline-flex min-w-[9.5rem] items-center justify-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] transition-colors duration-500",
                    state === "done" && tone === "ok" && "bg-risk-low-soft text-risk-low",
                    state === "done" &&
                      tone === "flag" &&
                      "bg-risk-moderate-soft text-risk-moderate",
                    state !== "done" && "bg-muted text-muted-foreground",
                  )}
                >
                  {state === "done" && tone === "ok" ? <Check className="size-3" /> : null}
                  {state === "done" && tone === "flag" ? (
                    <span className="size-1.5 rounded-full bg-risk-moderate" />
                  ) : null}
                  {state === "running" ? <Loader2 className="size-3 animate-spin" /> : null}
                  {state === "queued" ? <Circle className="size-2.5" /> : null}
                  {state === "done" ? done : state === "running" ? running : "Queued"}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Floating report summary (Bottom-Left) */}
      <div
        className="parallax absolute -bottom-10 -left-4 sm:-left-12 z-20"
        style={{ "--speed": -0.12 } as CSSProperties}
      >
        <div className="animate-float w-64 rounded-2xl border border-border bg-paper p-4 shadow-float">
          <div className="flex items-center justify-between">
            <p className="eyebrow text-muted-foreground">Overall assessment</p>
            <span className="inline-flex items-center gap-1 rounded-full bg-risk-moderate-soft px-2 py-0.5 font-mono text-[10px] font-semibold text-risk-moderate">
              <ShieldAlert className="size-3" /> Needs Review
            </span>
          </div>
          <p className="font-display mt-2 text-lg leading-tight text-foreground">
            Further verification required
          </p>
          <div className="mt-3 flex gap-1">
            <span className="h-1.5 flex-1 rounded-full bg-risk-low" title="Verified: 7 checks" />
            <span
              className={cn(
                "h-1.5 flex-1 rounded-full bg-risk-moderate transition-opacity duration-700",
                shown >= 2 ? "opacity-100" : "opacity-25",
              )}
              title="Needs Review: 1 check"
            />
            <span className="h-1.5 flex-1 rounded-full bg-risk-high/30" title="Flagged: 0" />
            <span className="h-1.5 flex-1 rounded-full bg-risk-unknown/30" title="Pending: 1" />
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-border pt-2 text-[11px] text-muted-foreground">
            <span>2 discrepancies flagged</span>
            <span className="font-mono text-terracotta">Ref: E-11</span>
          </div>
        </div>
      </div>

      {/* Floating evidence chip (Top-Right) */}
      <div
        className="parallax absolute -right-3 top-8 hidden sm:block lg:-right-8 z-20"
        style={{ "--speed": -0.06 } as CSSProperties}
      >
        <div
          className="animate-float flex items-center gap-3 rounded-2xl border border-border bg-paper px-4 py-3 shadow-float"
          style={{ animationDelay: "1.2s" }}
        >
          <span className="grid size-9 place-items-center rounded-xl bg-risk-low-soft text-risk-low">
            <ShieldCheck className="size-5" />
          </span>
          <div>
            <p className="font-mono text-[10px] text-muted-foreground">REGISTRY CROSS-CHECK</p>
            <p className="text-sm font-semibold text-foreground">27 Sources Verified</p>
          </div>
        </div>
      </div>

      {/* Floating report card: Active Encumbrance Detection (Middle-Right) */}
      <div
        className="parallax absolute -right-2 top-48 hidden sm:block lg:-right-6 z-20"
        style={{ "--speed": -0.09 } as CSSProperties}
      >
        <div
          className="animate-float w-56 rounded-2xl border border-border bg-paper p-3.5 shadow-float"
          style={{ animationDelay: "2.4s" }}
        >
          <div className="flex items-center gap-2">
            <span className="grid size-6 place-items-center rounded-full bg-risk-moderate-soft text-risk-moderate">
              <AlertTriangle className="size-3.5" />
            </span>
            <span className="font-mono text-[10px] font-semibold text-risk-moderate">
              ENCUMBRANCE FLAG
            </span>
          </div>
          <p className="mt-1.5 text-xs font-medium text-foreground">
            Unregistered Mortgage (2021)
          </p>
          <p className="text-[10px] text-muted-foreground">
            Discharge receipt pending verification
          </p>
        </div>
      </div>
    </div>
  );
}
