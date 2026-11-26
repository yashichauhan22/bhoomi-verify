import { useEffect, useState, type CSSProperties } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Check,
  ChevronRight,
  GitBranch,
  Layers,
  Sparkles,
} from "lucide-react";

import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";
import { AGENTS, WORKFLOW_STAGES } from "./content";
import { Live } from "./Live";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { BorderBeam } from "./BorderBeam";

const RADIUS = 40; // % of the diagram
const AUTOPLAY_MS = 3800;

function nodePosition(i: number) {
  const angle = (-90 + i * (360 / AGENTS.length)) * (Math.PI / 180);
  return { x: 50 + RADIUS * Math.cos(angle), y: 50 + RADIUS * Math.sin(angle) };
}

export function Solution() {
  const [active, setActive] = useState(0);
  const [activeWorkflowStage, setActiveWorkflowStage] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  // Only auto-advance while the section is actually on screen.
  const [ref, inView] = useInView<HTMLDivElement>({ once: false, threshold: 0.35 });
  const playing = inView && !paused && !reduced;

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % AGENTS.length), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [playing]);

  const select = (i: number) => {
    setActive(i);
    setPaused(true);
  };

  const agent = AGENTS[active] ?? AGENTS[0]!;
  const ActiveIcon = agent.icon;

  const currentStage = WORKFLOW_STAGES[activeWorkflowStage] ?? WORKFLOW_STAGES[0]!;
  const StageIcon = currentStage.icon;

  return (
    <section id="solution" className="relative overflow-hidden bg-forest py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-survey-grid-dark [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      {/* Faint architectural elevation: the documents the agents are reading */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 opacity-[0.12] [mask-image:linear-gradient(to_left,black,transparent_85%)] lg:block">
        <Photo
          image="blueprint"
          decorative
          zoom={false}
          ratio="size-full"
          className="bg-transparent"
          imgClassName="animate-drift"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          tone="dark"
          align="center"
          eyebrow="Our solution & workflow"
          title="One property. Multiple investigations. One comprehensive report."
          intro="Follow the 7-stage connected due diligence pipeline below, powered by our Main Deep Agent and nine specialised AI subagents."
        />

        {/* 7-STAGE CONNECTED VISUAL WORKFLOW PIPELINE */}
        <div className="mt-14">
          <Reveal>
            <div className="flex items-center justify-between border-b border-forest-line pb-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-sage">
                  End-to-End Investigation Lifecycle
                </span>
                <h3 className="font-display mt-1 text-2xl font-medium text-on-forest">
                  7-Stage Connected Due Diligence Workflow
                </h3>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-forest-line bg-primary-deep/50 px-3 py-1 font-mono text-xs text-on-forest-muted">
                <GitBranch className="size-3 text-sage" /> Automated Pipeline
              </span>
            </div>
          </Reveal>

          {/* Connected horizontal stage timeline with scroll-triggered animations */}
          <Live threshold={0.15} className="relative mt-8">
            {/* Desktop connecting guide line */}
            <div
              className="draw-x pointer-events-none absolute top-7 left-[5%] right-[5%] hidden h-0.5 bg-gradient-to-r from-sage via-terracotta to-on-forest lg:block"
              aria-hidden
            />

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
              {WORKFLOW_STAGES.map((stg, i) => {
                const Icon = stg.icon;
                const isSelected = i === activeWorkflowStage;
                return (
                  <Reveal
                    key={stg.title}
                    delay={i * 80}
                    className="relative flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveWorkflowStage(i)}
                      className={cn(
                        "group relative flex flex-1 flex-col rounded-2xl border p-4 text-left transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage",
                        isSelected
                          ? "border-terracotta bg-primary-deep shadow-float translate-y-[-2px]"
                          : "border-forest-line bg-primary-deep/40 hover:bg-primary-deep/80 hover:border-on-forest-muted",
                      )}
                    >
                      {/* Step Indicator Node */}
                      <div className="relative z-10 flex items-center justify-between">
                        <span
                          className={cn(
                            "grid size-9 place-items-center rounded-xl border text-xs font-mono font-bold transition-all",
                            isSelected
                              ? "border-terracotta bg-terracotta text-primary-foreground shadow-sm"
                              : "border-forest-line bg-forest text-on-forest group-hover:border-sage",
                          )}
                        >
                          <Icon className="size-4" />
                        </span>
                        <span
                          className={cn(
                            "font-mono text-xs font-semibold",
                            isSelected ? "text-terracotta-soft" : "text-on-forest-muted",
                          )}
                        >
                          0{stg.step}
                        </span>
                      </div>

                      <h4 className="font-display mt-3 text-sm font-medium leading-snug text-on-forest">
                        {stg.title}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-on-forest-muted line-clamp-3">
                        {stg.description}
                      </p>

                      <div className="mt-auto pt-3 border-t border-forest-line/50">
                        <span className="inline-block rounded-md bg-forest px-2 py-0.5 font-mono text-[9px] uppercase tracking-wide text-sage">
                          {stg.badge}
                        </span>
                      </div>
                    </button>
                  </Reveal>
                );
              })}
            </div>

            {/* Selected Stage Detail Card */}
            <div className="relative overflow-hidden mt-6 rounded-2xl border border-terracotta/40 bg-primary-deep/70 p-5 backdrop-blur-sm">
              <BorderBeam size={220} duration={8} colorFrom="oklch(0.72 0.07 140)" colorTo="oklch(0.6 0.125 42)" />
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-terracotta text-primary-foreground">
                    <StageIcon className="size-5" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-terracotta-soft">
                        Stage 0{currentStage.step} of 07
                      </span>
                      <span className="text-on-forest-muted">·</span>
                      <span className="text-xs text-sage font-mono">{currentStage.badge}</span>
                    </div>
                    <h4 className="font-display text-lg font-medium text-on-forest">
                      {currentStage.title}
                    </h4>
                  </div>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-forest-line bg-forest/60 px-4 py-2">
                  <span className="font-mono text-xs text-on-forest-muted">Deliverable:</span>
                  <span className="text-xs font-semibold text-on-forest">{currentStage.output}</span>
                </div>
              </div>
            </div>
          </Live>
        </div>

        {/* 9 SPECIALISED AI SUBAGENTS ORBIT ARCHITECTURE */}
        <div className="mt-24 border-t border-forest-line pt-16">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <span className="font-mono text-xs uppercase tracking-wider text-sage">
                Multi-Agent Architecture
              </span>
              <h3 className="font-display mt-1 text-3xl font-medium text-on-forest">
                Coordinated by the Main Deep Agent
              </h3>
              <p className="mt-2 text-sm text-on-forest-muted">
                Each AI agent specializes in one distinct verification dimension, working in parallel to surface contradictions and cross-verify findings.
              </p>
            </div>
          </Reveal>

          <div
            ref={ref}
            className="mt-14 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
          {/* Orbit diagram */}
          <Reveal from="scale" className="relative mx-auto aspect-square w-full max-w-[560px]">
            <Live threshold={0.3} className="absolute inset-0">
              <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden>
                <circle
                  cx="50"
                  cy="50"
                  r="48.5"
                  fill="none"
                  className="animate-spin-slow stroke-forest-line"
                  strokeWidth="0.2"
                  strokeDasharray="0.4 2.2"
                  strokeLinecap="round"
                />
                <circle
                  cx="50"
                  cy="50"
                  r={RADIUS}
                  fill="none"
                  className="stroke-forest-line"
                  strokeWidth="0.25"
                  strokeDasharray="0.8 1.2"
                />
                {AGENTS.map((a, i) => {
                  const p = nodePosition(i);
                  const on = i === active;
                  return (
                    <line
                      key={a.id}
                      x1="50"
                      y1="50"
                      x2={p.x}
                      y2={p.y}
                      strokeWidth={on ? 0.45 : 0.2}
                      strokeDasharray={on ? "1.5 1.5" : "0.6 1.4"}
                      className={cn(
                        "transition-all duration-500",
                        on ? "stroke-on-forest animate-dash" : "stroke-forest-line",
                      )}
                    />
                  );
                })}
              </svg>

              {/* Hub */}
              <div className="absolute top-1/2 left-1/2 grid size-[30%] -translate-x-1/2 -translate-y-1/2 place-items-center">
                <span className="animate-pulse-ring absolute inset-0 rounded-full border border-on-forest-muted/40" />
                <span
                  className="animate-pulse-ring absolute inset-0 rounded-full border border-on-forest-muted/30"
                  style={{ animationDelay: "1.2s" }}
                />
                <div className="relative grid size-full place-items-center rounded-full bg-on-forest text-center shadow-float">
                  <div className="px-2">
                    <BrainCircuit className="mx-auto size-6 text-primary sm:size-8" />
                    <p className="font-display mt-1 text-[11px] leading-tight font-semibold text-primary-deep sm:mt-2 sm:text-sm">
                      Main Deep
                      <br />
                      Agent
                    </p>
                  </div>
                </div>
              </div>

              {/* Nodes */}
              {AGENTS.map((a, i) => {
                const p = nodePosition(i);
                const on = i === active;
                const Icon = a.icon;
                return (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => select(i)}
                    onFocus={() => select(i)}
                    aria-label={a.name}
                    aria-pressed={on}
                    className="pop-in group absolute flex -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center gap-1.5 focus-visible:outline-none"
                    style={{ left: `${p.x}%`, top: `${p.y}%`, "--i": i * 0.55 } as CSSProperties}
                  >
                    <span
                      className={cn(
                        "relative grid size-10 place-items-center rounded-full border transition-all duration-300 sm:size-12",
                        on
                          ? "scale-110 border-terracotta bg-terracotta text-primary-foreground shadow-float"
                          : "border-forest-line bg-primary-deep text-on-forest-muted group-hover:scale-105 group-hover:border-on-forest-muted group-hover:text-on-forest group-focus-visible:ring-2 group-focus-visible:ring-sage",
                      )}
                    >
                      {on && !reduced ? (
                        <span className="animate-pulse-ring absolute inset-0 rounded-full border border-terracotta" />
                      ) : null}
                      <Icon className="size-4 sm:size-5" />
                    </span>
                    <span
                      className={cn(
                        "hidden whitespace-nowrap text-xs font-medium transition-colors sm:block",
                        on ? "text-on-forest" : "text-on-forest-muted",
                      )}
                    >
                      {a.short}
                    </span>
                  </button>
                );
              })}
            </Live>
          </Reveal>

          {/* Detail panel */}
          <Reveal delay={120} from="right">
            <div
              key={agent.id}
              className="animate-in fade-in slide-in-from-bottom-2 rounded-3xl border border-forest-line bg-primary-deep/60 p-7 backdrop-blur-sm duration-500 sm:p-9"
              aria-live="polite"
            >
              <div className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-2xl bg-terracotta text-primary-foreground">
                  <ActiveIcon className="size-5" />
                </span>
                <span className="font-mono text-sm text-on-forest-muted">
                  Agent {agent.index} / 09
                </span>
              </div>
              <h3 className="font-display mt-7 text-3xl leading-tight font-medium text-on-forest">
                {agent.name}
              </h3>
              <p className="mt-3 text-lg text-on-forest">{agent.line}</p>
              <p className="mt-4 leading-relaxed text-on-forest-muted">{agent.purpose}</p>
              <ul className="mt-7 flex flex-wrap gap-2">
                {agent.checks.map((c, i) => (
                  <li
                    key={c}
                    className="animate-in fade-in slide-in-from-left-2 inline-flex items-center gap-1.5 rounded-full border border-forest-line px-3 py-1.5 text-sm text-on-forest duration-500"
                    style={{ animationDelay: `${150 + i * 90}ms`, animationFillMode: "backwards" }}
                  >
                    <Check className="size-3.5 text-sage" />
                    {c}
                  </li>
                ))}
              </ul>
              <p className="mt-8 flex items-center gap-2 border-t border-forest-line pt-5 text-sm text-on-forest-muted">
                <ArrowUpRight className="size-4" />
                Reports findings to the Main Deep Agent for cross-verification
              </p>
            </div>

            {/* Tabs double as an autoplay timer */}
            <div className="mt-5 flex gap-1.5" role="tablist" aria-label="Choose an agent">
              {AGENTS.map((a, i) => (
                <button
                  key={a.id}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-label={a.name}
                  onClick={() => select(i)}
                  className="group relative h-3 flex-1 cursor-pointer focus-visible:outline-none"
                >
                  <span
                    className={cn(
                      "absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 overflow-hidden rounded-full transition-colors group-focus-visible:ring-2 group-focus-visible:ring-sage",
                      i === active
                        ? "bg-forest-line"
                        : "bg-forest-line group-hover:bg-on-forest-muted",
                    )}
                  >
                    {i === active ? (
                      <span
                        key={playing ? "run" : "hold"}
                        className={cn("absolute inset-0 bg-terracotta", playing && "tab-fill")}
                        style={{ "--tab-ms": `${AUTOPLAY_MS}ms` } as CSSProperties}
                      />
                    ) : null}
                  </span>
                </button>
              ))}
            </div>
            <p className="mt-4 text-xs text-on-forest-muted">
              Shown as the proposed system architecture.
            </p>
          </Reveal>
        </div>
      </div>
      </div>
    </section>
  );
}
