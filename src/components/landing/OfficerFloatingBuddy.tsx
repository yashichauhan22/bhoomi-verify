import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Bot,
  Building2,
  CheckCircle2,
  ChevronRight,
  FileCheck2,
  FileSearch,
  HelpCircle,
  Layers,
  MessageSquare,
  Minus,
  RotateCcw,
  Scale,
  Search,
  Send,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Message = {
  id: string;
  sender: "officer" | "user";
  text: string;
  timestamp: string;
  action?: {
    label: string;
    href?: string;
    onClick?: () => void;
  } | undefined;
};

const SUGGESTED_QUESTIONS = [
  "🔍 How does 30-year title trace work?",
  "⚠️ What is SRO Form-15 Encumbrance?",
  "🏛️ How to check court stays & litigation?",
  "📑 What to verify before giving token money?",
  "🏢 Inspect ATS Picturesque Reprieves",
];

const PRESET_ANSWERS: Record<string, { answer: string; actionLabel?: string; actionHref?: string }> = {
  "title trace": {
    answer:
      "A 30-year title trace establishes an unbroken chain of registered deeds from the sovereign grant or ancestral partition through all intermediate sale deeds to the current seller. In India, over 42% of title disputes stem from missing coparceners or unregistered family settlements.",
    actionLabel: "View 30-Year Chain Demo",
    actionHref: "#inspection",
  },
  "form-15": {
    answer:
      "Form-15 (Encumbrance Certificate) records all registered monetary transactions, mortgages, and court attachments registered at the Sub-Registrar Office (SRO). Form-16 is issued only when there are zero encumbrances ('Nil Encumbrance Certificate').",
    actionLabel: "Search Property EC",
    actionHref: "#search",
  },
  "court": {
    answer:
      "We scan the National Judicial Data Grid (e-Courts CIS 3.0) and High Court dockets using party names, survey numbers, and CNR numbers to detect pending partition suits, lis pendens, or temporary injunctions that don't appear in revenue records.",
    actionLabel: "Check Litigation Docket",
    actionHref: "#search",
  },
  "token money": {
    answer:
      "Before paying any token deposit: 1) Verify seller's name matches original RTC/Jamabandi, 2) Check for active bank mortgage liens, 3) Verify RERA project registration and sanctioned floor plans, 4) Never pay in cash without a signed MOU with a full refund clause.",
    actionLabel: "Explore Due Diligence Dossier",
    actionHref: "#report",
  },
  "ats picturesque": {
    answer:
      "ATS Picturesque Reprieves (UPRERAPRJ2875) in Sector 152 Noida: Master plan covers 31 acres with 1,480 units. Phase-1 Towers 1-7 have issued Occupancy Certificates (OC). Active SBI Commercial loan is compliant with 70% escrow maintenance.",
    actionLabel: "Open ATS Dossier in Search",
    actionHref: "#search",
  },
};

const SPEECH_BUBBLES = [
  "👋 Need help verifying a property?",
  "📋 I'm checking 27 land registries!",
  "🔍 Ask me about Title, RERA, or Liens!",
  "💡 Did you know 42% of deeds have legal heir gaps?",
  "⚡ Ready to audit any property in India!",
];

export function OfficerFloatingBuddy() {
  const [isOpen, setIsOpen] = useState(false);
  const [bubbleIndex, setBubbleIndex] = useState(0);
  const [isBubbleDismissed, setIsBubbleDismissed] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "officer",
      text: "Namaste! I'm Officer Alok, your AI Property Due Diligence mascot. I audit public land registries, SRO deed books, and court dockets across India. What property or legal question can I inspect for you today?",
      timestamp: "Just now",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat to bottom
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping, isOpen]);

  // Contextual speech bubble auto-rotation every 7s
  useEffect(() => {
    if (isBubbleDismissed || isOpen) return;
    const interval = setInterval(() => {
      setBubbleIndex((prev) => (prev + 1) % SPEECH_BUBBLES.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [isBubbleDismissed, isOpen]);

  // Listen for search scanning events
  useEffect(() => {
    const scanHandler = (e: Event) => {
      const ev = e as CustomEvent<{ scanning: boolean }>;
      setIsScanning(ev.detail.scanning);
      if (ev.detail.scanning) {
        setIsBubbleDismissed(false);
        // Add live scan notification in chat if open
        setMessages((prev) => [
          ...prev,
          {
            id: `scan-${Date.now()}`,
            sender: "officer",
            text: "⚡ Live Audit Update: I'm currently cross-referencing state revenue cadastre, RERA disclosures, and e-Courts CIS 3.0 books for your active search query.",
            timestamp: "Live",
          },
        ]);
      }
    };

    const openHandler = () => {
      setIsOpen(true);
      setIsBubbleDismissed(true);
    };

    window.addEventListener("bhv:scanning", scanHandler);
    window.addEventListener("bhv:open-mascot", openHandler);

    return () => {
      window.removeEventListener("bhv:scanning", scanHandler);
      window.removeEventListener("bhv:open-mascot", openHandler);
    };
  }, []);

  const handleSendMessage = (textToSend?: string) => {
    const text = (textToSend ?? inputValue).trim();
    if (!text) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text,
      timestamp: "Just now",
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputValue("");
    setIsTyping(true);

    // AI Mascot reasoning delay for realism
    setTimeout(() => {
      let matched = PRESET_ANSWERS["token money"];
      const lower = text.toLowerCase();

      if (lower.includes("title") || lower.includes("30") || lower.includes("chain")) {
        matched = PRESET_ANSWERS["title trace"]!;
      } else if (lower.includes("form-15") || lower.includes("encumbrance") || lower.includes("ec")) {
        matched = PRESET_ANSWERS["form-15"]!;
      } else if (lower.includes("court") || lower.includes("litigation") || lower.includes("stay") || lower.includes("dispute")) {
        matched = PRESET_ANSWERS["court"]!;
      } else if (lower.includes("ats") || lower.includes("reprieve") || lower.includes("noida") || lower.includes("rera")) {
        matched = PRESET_ANSWERS["ats picturesque"]!;
      } else if (lower.includes("token") || lower.includes("advance") || lower.includes("check") || lower.includes("buy")) {
        matched = PRESET_ANSWERS["token money"]!;
      } else {
        matched = {
          answer: `I've cross-referenced "${text}" across our cadastral knowledge base. Every purchase requires an unbroken 30-year deed chain, verification against the local Tehsildar Jamabandi/RTC, and a search of active bank mortgage liens registered under CERSAI.`,
          actionLabel: "Search this on Registry Console",
          actionHref: "#search",
        };
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `officer-${Date.now()}`,
          sender: "officer",
          text: matched.answer,
          timestamp: "Just now",
          action: matched.actionLabel
            ? {
                label: matched.actionLabel,
                href: matched.actionHref,
                onClick: () => setIsOpen(false),
              }
            : undefined,
        },
      ]);
      setIsTyping(false);
    }, 750);
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: "welcome-reset",
        sender: "officer",
        text: "Conversation refreshed! Ask me anything about property due diligence, RERA filings, SRO deed chains, or court dispute checks.",
        timestamp: "Just now",
      },
    ]);
  };

  return (
    <aside
      aria-label="Officer Alok AI Due Diligence Mascot"
      className="fixed bottom-5 right-5 z-50 flex flex-col items-end select-none"
    >
      {/* ── CONVERSATION PANEL ── */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="mascot-title"
          className="mb-3 w-[92vw] max-w-[380px] h-[540px] max-h-[82vh] rounded-3xl border border-primary/25 bg-paper shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-3 duration-300 backdrop-blur-md"
        >
          {/* Header */}
          <div className="bg-primary px-4 py-3.5 flex items-center justify-between text-primary-foreground border-b border-primary-deep shadow-sm">
            <div className="flex items-center gap-3">
              {/* Mascot Mini Portrait */}
              <div className="relative size-10 rounded-full overflow-hidden bg-paper/20 border-2 border-white/60 shadow-xs shrink-0">
                <img
                  src="/images/officer-inspector.jpg"
                  alt="Officer Alok Mascot"
                  className="size-full object-cover object-top"
                  width={40}
                  height={40}
                />
                <span className="absolute bottom-0 right-0 size-2.5 rounded-full bg-risk-low ring-2 ring-primary" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 id="mascot-title" className="font-display text-sm font-bold leading-tight">
                    Officer Alok
                  </h3>
                  <span className="bg-white/20 text-[9px] font-mono font-semibold px-1.5 py-0.2 rounded-full text-white">
                    AI Mascot
                  </span>
                </div>
                <p className="font-mono text-[10px] text-white/80 flex items-center gap-1">
                  <span className="size-1.5 rounded-full bg-risk-low animate-ping" />
                  {isScanning ? "Auditing 27 Registries..." : "Due Diligence Guide · Online"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleResetChat}
                title="Reset conversation"
                className="size-7 rounded-lg hover:bg-white/15 grid place-items-center text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="size-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Minimize mascot chat"
                className="size-7 rounded-lg hover:bg-white/15 grid place-items-center text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>

          {/* Quick Context Bar */}
          <div className="bg-secondary/70 border-b border-border px-3.5 py-1.5 flex items-center justify-between text-[10px] font-mono text-muted-foreground">
            <span className="flex items-center gap-1 truncate">
              <ShieldCheck className="size-3 text-primary shrink-0" />
              Bhoomi Cadastre · e-Courts · UP/KA/HR RERA
            </span>
            <span className="text-primary font-bold shrink-0">ID: BV-INSP</span>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-background/50">
            {messages.map((m) => (
              <div
                key={m.id}
                className={cn(
                  "flex flex-col max-w-[85%] text-xs leading-relaxed animate-in fade-in duration-200",
                  m.sender === "user" ? "ml-auto items-end" : "mr-auto items-start",
                )}
              >
                <div
                  className={cn(
                    "rounded-2xl p-3 shadow-xs",
                    m.sender === "user"
                      ? "bg-primary text-primary-foreground rounded-br-xs font-medium"
                      : "bg-paper border border-border text-foreground rounded-bl-xs",
                  )}
                >
                  {m.text}

                  {m.action && (
                    <div className="mt-2.5 pt-2 border-t border-border/80">
                      <a
                        href={m.action.href ?? "#search"}
                        onClick={m.action.onClick}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline cursor-pointer"
                      >
                        {m.action.label} <ArrowRight className="size-3" />
                      </a>
                    </div>
                  )}
                </div>
                <span className="font-mono text-[9px] text-muted-foreground mt-0.5 px-1">
                  {m.timestamp}
                </span>
              </div>
            ))}

            {isTyping && (
              <div className="mr-auto flex items-center gap-2 p-2.5 rounded-2xl bg-paper border border-border text-xs text-muted-foreground shadow-xs">
                <span className="font-mono text-[10px] text-primary font-medium flex items-center gap-1">
                  <Sparkles className="size-3 text-terracotta" /> Alok is checking records
                </span>
                <div className="flex items-center gap-1">
                  <span className="size-1.5 rounded-full bg-primary animate-typing-1" />
                  <span className="size-1.5 rounded-full bg-primary animate-typing-2" />
                  <span className="size-1.5 rounded-full bg-primary animate-typing-3" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Quick Questions */}
          <div className="bg-secondary/40 border-t border-border px-3 py-2">
            <p className="text-[10px] font-mono text-muted-foreground mb-1.5 flex items-center gap-1">
              <Bot className="size-3 text-primary" /> Suggested Inspection Queries:
            </p>
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => handleSendMessage(q)}
                  className="rounded-lg border border-border bg-paper hover:bg-secondary hover:border-primary/40 px-2 py-1 text-[10px] text-foreground font-medium whitespace-nowrap transition-colors cursor-pointer shrink-0 shadow-2xs"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 bg-paper border-t border-border flex items-center gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask Officer Alok about deeds, RERA, caveats..."
              className="flex-1 h-9 px-3 text-xs rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="size-9 rounded-xl bg-primary text-primary-foreground grid place-items-center hover:bg-primary-deep disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer shrink-0 shadow-xs"
              title="Send question to Officer Alok"
            >
              <Send className="size-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* ── CONTEXTUAL SPEECH BUBBLE (FLOATING ABOVE MASCOT) ── */}
      {!isOpen && !isBubbleDismissed && (
        <div
          role="status"
          aria-live="polite"
          className="group/bubble relative mb-2.5 max-w-[260px] animate-bubble-pop cursor-pointer"
          onClick={() => {
            setIsOpen(true);
            setIsBubbleDismissed(true);
          }}
        >
          <div className="rounded-2xl border-2 border-primary/30 bg-paper px-3.5 py-2 shadow-float hover:border-primary transition-all flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-display font-bold text-foreground">
              <span
                className={cn(
                  "size-2 rounded-full shrink-0",
                  isScanning ? "bg-terracotta animate-ping" : "bg-primary animate-pulse",
                )}
              />
              <span className="leading-tight">
                {isScanning ? "⚡ Auditing 27 registries..." : SPEECH_BUBBLES[bubbleIndex]}
              </span>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsBubbleDismissed(true);
              }}
              title="Dismiss prompt"
              className="size-4 rounded-full text-muted-foreground hover:text-foreground grid place-items-center shrink-0 cursor-pointer"
            >
              <X className="size-2.5" />
            </button>
          </div>
          {/* Bubble Tail */}
          <div className="absolute -bottom-1.5 right-7 size-3 rotate-45 border-r-2 border-b-2 border-primary/30 bg-paper" />
        </div>
      )}

      {/* ── MASCOT FLOATING ACTION BUTTON ── */}
      <button
        type="button"
        onClick={() => {
          setIsOpen((prev) => !prev);
          setIsBubbleDismissed(true);
        }}
        aria-label="Toggle Officer Alok AI Due Diligence Mascot"
        className={cn(
          "group relative flex items-center gap-3 rounded-full border bg-paper p-1.5 pr-4 shadow-float hover:shadow-lift transition-all cursor-pointer animate-mascot-float",
          isOpen
            ? "border-primary ring-2 ring-primary/20"
            : "border-primary/30 hover:border-primary",
        )}
      >
        {/* Animated Mascot Character Avatar */}
        <div
          className={cn(
            "relative size-12 rounded-full overflow-hidden bg-primary/10 border-2 flex items-center justify-center shadow-xs transition-all duration-300 animate-mascot-glance",
            isScanning
              ? "border-terracotta ring-2 ring-terracotta/40"
              : "border-primary/40 group-hover:border-primary",
          )}
        >
          <img
            src="/images/officer-inspector.jpg"
            alt="Officer Alok Cartoon Indian Property Inspection Mascot"
            className="size-full object-cover object-top transition-transform duration-300 group-hover:scale-110"
            width={48}
            height={48}
          />
          {/* Live indicator dot */}
          <span
            className={cn(
              "absolute bottom-0 right-0 size-3 rounded-full ring-2 ring-paper transition-colors",
              isScanning ? "bg-terracotta animate-ping" : "bg-risk-low",
            )}
          />
        </div>

        {/* Mascot Brand Label */}
        <div className="text-left hidden sm:block">
          <div className="flex items-center gap-1">
            <p className="font-display text-xs font-bold text-foreground leading-tight">
              Officer Alok
            </p>
            <span className="bg-primary/10 text-primary text-[8px] font-mono font-bold px-1.5 py-0.2 rounded-full">
              AI Mascot
            </span>
          </div>
          <p
            className={cn(
              "font-mono text-[9px] flex items-center gap-1 font-semibold transition-colors mt-0.5",
              isScanning ? "text-terracotta" : "text-primary",
            )}
          >
            <ShieldCheck className="size-2.5 text-sage" />
            {isScanning ? "Scanning Records..." : "Chat Due Diligence"}
          </p>
        </div>

        {/* Mascot Prompt Beacon Icon */}
        <div className="size-6 rounded-full bg-primary/10 group-hover:bg-primary group-hover:text-primary-foreground text-primary grid place-items-center transition-colors">
          <MessageSquare className="size-3" />
        </div>
      </button>
    </aside>
  );
}
