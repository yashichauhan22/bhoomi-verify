import {
  CheckCircle2,
  FileCheck2,
  FileSearch,
  MessageSquare,
  RotateCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { BorderBeam } from "./BorderBeam";
import { Officer3DViewer } from "./Officer3DViewer";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type InspectionOfficerProps = {
  onOpenChat?: () => void;
};

const CHECKLIST = [
  {
    title: "Unbroken 30-Year Title Chain",
    desc: "Verify consecutive registered deeds without gaps or unregistered power-of-attorney transfers.",
  },
  {
    title: "Bank Mortgage Satisfaction (Form 16)",
    desc: "Ensure developer or previous owner loan charges are legally discharged before token advance.",
  },
  {
    title: "Cadastral Boundary GPS Reconciliation",
    desc: "Match Tehsildar Jamabandi survey maps against physical ground setbacks and perimeter coordinates.",
  },
  {
    title: "Zero Pending Lis Pendens / Injunctions",
    desc: "Audit e-Courts civil dockets to confirm no active coparcener disputes or status-quo stay orders.",
  },
];

export function InspectionOfficer({ onOpenChat }: InspectionOfficerProps) {
  const handleOpenChat = () => {
    if (onOpenChat) onOpenChat();
    else window.dispatchEvent(new CustomEvent("bhv:open-mascot"));
  };

  const triggerAuditDemo = () => {
    window.dispatchEvent(new CustomEvent("bhv:scanning", { detail: { scanning: true } }));
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent("bhv:scanning", { detail: { scanning: false } }));
    }, 3500);
  };

  return (
    <section id="officer" className="relative scroll-mt-20 overflow-hidden bg-secondary/35 py-16 sm:py-20 border-y border-border">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          align="center"
          eyebrow="Interactive 3D Officer"
          title={
            <>
              Meet Officer Alok ·{" "}
              <em className="font-normal text-primary italic">Your Due Diligence Assistant</em>
            </>
          }
          intro="Watch our 3D inspection sentinel actively examine deed books, cadastral maps, and court dockets in real time."
        />

        <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* LEFT: Compact Interactive 3D Officer Viewer */}
          <div className="lg:col-span-5">
            <Reveal from="left">
              <Officer3DViewer
                className="w-full"
                onOpenChat={handleOpenChat}
              />
            </Reveal>
          </div>

          {/* RIGHT: Officer Inspection Checklist & Actionable Advisory */}
          <div className="lg:col-span-7">
            <Reveal from="right">
              <div className="rounded-3xl border border-border bg-paper p-6 sm:p-8 shadow-card">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs uppercase tracking-wider text-primary font-bold">
                        Cadastre 3.0 Telemetry
                      </span>
                      <span className="text-muted-foreground">·</span>
                      <span className="font-mono text-[11px] text-muted-foreground">ID: BV-AI-0419</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-foreground mt-0.5">
                      Autonomous Property Inspection Checklist
                    </h3>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-risk-low/30 bg-risk-low-soft px-3 py-1 font-mono text-xs font-semibold text-risk-low">
                    <ShieldCheck className="size-3.5" />
                    <span>Live Audit Active</span>
                  </span>
                </div>

                {/* 4 Checklist Items */}
                <div className="mt-5 space-y-3.5">
                  {CHECKLIST.map((item, idx) => (
                    <div
                      key={item.title}
                      className="flex items-start gap-3 rounded-xl border border-border/80 bg-secondary/40 p-3.5 transition-colors hover:border-primary/30 hover:bg-secondary/70"
                    >
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary/10 text-primary mt-0.5">
                        <CheckCircle2 className="size-3.5" />
                      </span>
                      <div>
                        <h4 className="font-display text-sm font-semibold text-foreground">
                          {item.title}
                        </h4>
                        <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bottom Actions */}
                <div className="mt-6 pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      onClick={handleOpenChat}
                      size="sm"
                      className="gap-1.5 rounded-xl"
                    >
                      <MessageSquare className="size-3.5" />
                      <span>Chat with Officer Alok</span>
                    </Button>
                    <button
                      type="button"
                      onClick={triggerAuditDemo}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-secondary px-3 py-2 text-xs font-mono text-foreground hover:bg-secondary/80 cursor-pointer transition-colors"
                    >
                      <RotateCw className="size-3 text-primary animate-spin-slow" />
                      <span>Simulate Deep Audit</span>
                    </button>
                  </div>

                  <span className="font-mono text-[11px] text-muted-foreground flex items-center gap-1">
                    <Sparkles className="size-3 text-terracotta" /> 27 Registries Online
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
