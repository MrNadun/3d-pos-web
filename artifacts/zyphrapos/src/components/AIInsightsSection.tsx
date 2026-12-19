import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Bot,
  Check,
  ChevronRight,
  Lightbulb,
  LineChart,
  Package,
  RotateCcw,
  Sparkles,
  Trash2,
  TrendingUp,
  User,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Capability = "Profitability" | "Inventory" | "Performance" | "Retention";

interface Insight {
  capability: Capability;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  question: string;
  /** The one-sentence answer up front. */
  finding: string;
  /** The data behind it, so the claim is auditable. */
  evidence: string[];
  /** What to do next. */
  action: string;
  /** Where the numbers came from. */
  basis: string;
}

const INSIGHTS: Insight[] = [
  {
    capability: "Profitability",
    icon: TrendingUp,
    question: "Which products earn the most profit?",
    finding:
      "Special Chicken Rice and Iced Milo return 34% of your gross profit from 27% of your revenue. They are the business. Special Rice Bowl is the opposite problem: it sells three times as often, but at 4% margin.",
    evidence: [
      "Special Chicken Rice: 18% of revenue, 62% gross margin",
      "Iced Milo: 9% of revenue, 71% gross margin",
      "Special Rice Bowl: 31% of units, 4% gross margin",
    ],
    action:
      "Reprice the Rice Bowl by LKR 150. That keeps it below both nearby competitors and recovers about LKR 96,000 a month at your current volume.",
    basis: "Last 8 weeks Â· 4,182 line items",
  },
  {
    capability: "Inventory",
    icon: Package,
    question: "What do I need to reorder this week?",
    finding:
      "Three items will run out before your next delivery window, and sugar is the urgent one. It sits in 34 of your 61 menu items, so a stockout would hit most of the menu at once.",
    evidence: [
      "Sugar: 1.8 days of cover remaining",
      "Coconut milk: 2.6 days remaining",
      "Lettuce: 3.1 days remaining",
    ],
    action:
      "Quantities are already costed against your trailing 8-week usage: 24 kg sugar, 18 units coconut milk, 14 heads lettuce. One combined order from your usual supplier clears all three and stays under your LKR 120,000 free-delivery threshold.",
    basis: "Stock on hand vs. trailing 8-week usage",
  },
  {
    capability: "Performance",
    icon: LineChart,
    question: "Why did sales drop this week?",
    finding:
      "Revenue fell 15.4% against the previous week, but this is largely a channel shift rather than lost demand. Dine-in covers dropped on the two heaviest rainfall days while delivery rose, so most of the gap should return within four to five days.",
    evidence: [
      "Total revenue: -15.4% week over week",
      "Dine-in covers: -22% on Tuesday and Wednesday; those were the two heaviest rainfall days",
      "Delivery: +38.8% across the same two days, for a net loss of only 4.1%",
    ],
    action:
      "Do not discount yet, wait out the weather. The signal worth acting on is that your 6pm-8pm dine-in slot is also down 11% on dry days, which points at the new second outlet competing for evening trade rather than at demand.",
    basis: "Last 7 days vs. prior 7 days",
  },
  {
    capability: "Retention",
    icon: RotateCcw,
    question: "Which customers are worth winning back?",
    finding:
      "142 customers have not visited in 45 to 90 days. They were worth about LKR 310,000 over that period at an average basket of LKR 2,180, well above your LKR 1,420 shop average, so the lapse is costing you more than a typical churn.",
    evidence: [
      "61 customers: bought weekly, then stopped after your February price rise",
      "48 customers: shifted to a competitor's Sunday offer",
      "Remaining 33: long-tail, mostly under LKR 900 a visit",
    ],
    action:
      "Start with the 61. A targeted WhatsApp offer costs roughly LKR 900 in credits and has historically returned about a third of lapsed spend, against far less than reacquiring them through paid ads.",
    basis: "90-day customer cohorts vs. average basket",
  },
];

interface Message {
  role: "user" | "ai";
  id: number;
  insight?: Insight;
}

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function AIInsightsSection() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const idRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  /* Pin the transcript to the newest message without scrolling the page â€”
     scrollIntoView on a nested container drags the whole document with it. */
  const scrollToLatest = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, []);

  useEffect(() => {
    scrollToLatest();
  }, [messages, isTyping, scrollToLatest]);

  /* Entrance animation, skipped when the visitor asks for reduced motion. */
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".ai-reveal",
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
          }
        );
      }, sectionRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  /* Clear any in-flight reply so a dismissed chat never writes back into state. */
  useEffect(() => () => { if (timerRef.current) window.clearTimeout(timerRef.current); }, []);

  const handleAsk = (idx: number) => {
    if (isTyping) return;
    setMessages((prev) => [...prev, { role: "user", id: ++idRef.current, insight: INSIGHTS[idx] }]);
    setActiveIdx(idx);
    setIsTyping(true);

    timerRef.current = window.setTimeout(
      () => {
        setMessages((prev) => [...prev, { role: "ai", id: ++idRef.current, insight: INSIGHTS[idx] }]);
        setIsTyping(false);
        timerRef.current = null;
      },
      prefersReducedMotion() ? 120 : 1400
    );
  };

  const handleClear = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setMessages([]);
    setActiveIdx(null);
    setIsTyping(false);
  };

  return (
    <section
      ref={sectionRef}
      id="ai-insights"
      className="world-section scroll-mt-24"
      aria-labelledby="ai-insights-heading"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,174,239,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,174,239,0.03) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute right-0 top-1/4 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,174,239,0.07) 0%, transparent 70%)" }}
      />

      <div className="world-container relative z-10">
        {/* â”€â”€ Header â”€â”€ */}
        <div className="text-center mb-12 md:mb-16 ai-reveal">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-[0.14em] mb-6"
            style={{
              background: "rgba(0,174,239,0.1)",
              border: "1px solid rgba(0,174,239,0.25)",
              color: "#00AEEF",
            }}
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            AI Business Intelligence
          </div>

          <h2
            id="ai-insights-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-5 max-w-3xl mx-auto"
          >
            Ask a question. Get the{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #00AEEF, #0066cc)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              answer, the evidence, and the next step.
            </span>
          </h2>

          <p
            className="text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ color: "rgba(255,255,255,0.55)" }}
          >
            Zyphra reads your POS, inventory and customer data continuously, then answers in plain
            language, with the numbers attached, so you can check the reasoning before you act.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8 items-start">
          {/* â”€â”€ Suggested questions â”€â”€ */}
          <div className="lg:col-span-2 space-y-3">
            <div className="ai-reveal flex items-center justify-between gap-3 mb-4">
              <p
                className="text-[11px] font-bold uppercase tracking-[0.14em]"
                style={{ color: "rgba(255,255,255,0.45)" }}
              >
                Try asking
              </p>
              <span className="text-[11px]" style={{ color: "rgba(255,255,255,0.3)" }}>
                4 capabilities
              </span>
            </div>

            <ul className="space-y-3" aria-label="Suggested questions for Zyphra">
              {INSIGHTS.map((item, idx) => {
                const Icon = item.icon;
                const selected = activeIdx === idx;
                return (
                  <li key={item.question} className="ai-reveal">
                    <button
                      type="button"
                      onClick={() => handleAsk(idx)}
                      disabled={isTyping}
                      aria-pressed={selected}
                      data-testid={`btn-q${idx + 1}`}
                      className="group w-full text-left rounded-2xl p-4 sm:p-5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AEEF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
                      style={{
                        background: selected ? "rgba(0,174,239,0.1)" : "rgba(255,255,255,0.03)",
                        border: `1px solid ${selected ? "rgba(0,174,239,0.4)" : "rgba(255,255,255,0.07)"}`,
                        opacity: isTyping && !selected ? 0.5 : 1,
                        cursor: isTyping ? "not-allowed" : "pointer",
                        boxShadow: selected ? "0 14px 28px -18px rgba(0,174,239,0.5)" : "none",
                      }}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors"
                          style={{
                            background: selected ? "rgba(0,174,239,0.2)" : "rgba(255,255,255,0.05)",
                            border: `1px solid ${selected ? "rgba(0,174,239,0.35)" : "rgba(255,255,255,0.08)"}`,
                          }}
                        >
                          <Icon className="w-4 h-4" style={{ color: selected ? "#00AEEF" : "rgba(255,255,255,0.55)" }} />
                        </span>

                        <span className="min-w-0">
                          <span
                            className="block text-[11px] font-bold uppercase tracking-[0.14em] mb-1"
                            style={{ color: selected ? "#00AEEF" : "rgba(255,255,255,0.35)" }}
                          >
                            {item.capability}
                          </span>
                          <span
                            className="block text-sm font-medium leading-relaxed"
                            style={{ color: "rgba(255,255,255,0.85)" }}
                          >
                            {item.question}
                          </span>
                        </span>

                        {selected ? (
                          <Check
                            className="w-4 h-4 shrink-0 mt-1 ml-auto"
                            style={{ color: "#00AEEF" }}
                            aria-hidden="true"
                          />
                        ) : (
                          <ChevronRight
                            className="w-4 h-4 shrink-0 mt-1 ml-auto transition-transform group-hover:translate-x-0.5"
                            style={{ color: "rgba(255,255,255,0.3)" }}
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* â”€â”€ Zyphra transcript â”€â”€ */}
          <div className="lg:col-span-3 ai-reveal w-full">
            <div
              className="rounded-2xl overflow-hidden flex flex-col h-[440px] md:h-[500px]"
              style={{
                background: "rgba(8,12,20,0.95)",
                border: "1px solid rgba(0,174,239,0.2)",
                boxShadow: "0 20px 60px rgba(0,0,0,0.5), 0 0 40px rgba(0,174,239,0.08)",
              }}
            >
              {/* Title bar */}
              <div
                className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 shrink-0"
                style={{ background: "rgba(0,174,239,0.06)", borderBottom: "1px solid rgba(0,174,239,0.15)" }}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    aria-hidden="true"
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: "rgba(0,174,239,0.15)", border: "1px solid rgba(0,174,239,0.3)" }}
                  >
                    <Bot className="w-4 h-4" style={{ color: "#00AEEF" }} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold leading-tight" style={{ color: "rgba(255,255,255,0.9)" }}>
                      Zyphra
                    </p>
                    <p className="text-[11px] leading-tight" style={{ color: "rgba(255,255,255,0.4)" }}>
                      AI operations manager
                    </p>
                  </div>
                  <span
                    role="status"
                    className="hidden sm:flex items-center gap-1.5 text-[11px] font-medium px-2 py-1 rounded-full shrink-0"
                    style={{
                      background: "rgba(0,220,100,0.12)",
                      color: "#00dc64",
                      border: "1px solid rgba(0,220,100,0.2)",
                    }}
                  >
                    <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    Online
                  </span>
                </div>

                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClear}
                    data-testid="btn-clear-chat"
                    className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AEEF]"
                    style={{ color: "rgba(255,255,255,0.5)", border: "1px solid rgba(255,255,255,0.1)" }}
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Clear
                  </button>
                )}
              </div>

              {/* Transcript */}
              <div
                ref={scrollRef}
                className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-5 py-5 space-y-5"
                role="log"
                aria-live="polite"
                aria-label="Conversation with Zyphra"
                style={{ scrollbarWidth: "thin", scrollbarColor: "rgba(0,174,239,0.2) transparent" }}
              >
                {messages.length === 0 && !isTyping && (
                  <div className="h-full flex flex-col items-center justify-center gap-3 text-center px-4">
                    <span
                      aria-hidden="true"
                      className="w-14 h-14 rounded-2xl flex items-center justify-center"
                      style={{ background: "rgba(0,174,239,0.1)", border: "1px solid rgba(0,174,239,0.2)" }}
                    >
                      <Bot className="w-7 h-7" style={{ color: "#00AEEF" }} />
                    </span>
                    <p className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.55)" }}>
                      Pick a question to see Zyphra work
                    </p>
                    <p className="text-xs max-w-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
                      Each answer shows the finding, the data behind it, and the recommended action.
                    </p>
                  </div>
                )}

                {messages.map((m) =>
                  m.role === "user" ? (
                    <div key={m.id} className="flex gap-3 flex-row-reverse">
                      <span
                        aria-hidden="true"
                        className="w-8 h-8 rounded-xl shrink-0 flex items-center justify-center"
                        style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)" }}
                      >
                        <User className="w-4 h-4" style={{ color: "rgba(255,255,255,0.6)" }} />
                      </span>
                      <p
                        className="max-w-[85%] rounded-2xl rounded-tr-md px-4 py-3 text-sm leading-relaxed"
                        style={{
                          background: "rgba(255,255,255,0.06)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          color: "rgba(255,255,255,0.8)",
                        }}
                      >
                        {m.insight?.question}
                      </p>
                    </div>
                  ) : (
                    <div key={m.id} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="w-8 h-8 rounded-xl shrink-0 flex items-center justify-center mt-0.5"
                        style={{ background: "rgba(0,174,239,0.15)", border: "1px solid rgba(0,174,239,0.3)" }}
                      >
                        <Bot className="w-4 h-4" style={{ color: "#00AEEF" }} />
                      </span>

                      <div
                        className="min-w-0 max-w-[85%] rounded-2xl rounded-tl-md px-4 py-3.5"
                        style={{
                          background: "rgba(0,174,239,0.07)",
                          border: "1px solid rgba(0,174,239,0.18)",
                        }}
                      >
                        <p className="text-[11px] font-bold uppercase tracking-[0.14em] mb-2" style={{ color: "#00AEEF" }}>
                          {m.insight?.capability}
                        </p>

                        <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.92)" }}>
                          {m.insight?.finding}
                        </p>

                        {m.insight && m.insight.evidence.length > 0 && (
                          <ul className="mt-3 space-y-1.5" aria-label="Supporting data">
                            {m.insight.evidence.map((e) => (
                              <li key={e} className="flex items-start gap-2 text-xs leading-relaxed">
                                <span
                                  aria-hidden="true"
                                  className="w-1 h-1 rounded-full shrink-0 mt-1.5"
                                  style={{ background: "rgba(0,174,239,0.7)" }}
                                />
                                <span className="tabular-nums" style={{ color: "rgba(255,255,255,0.6)" }}>
                                  {e}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {m.insight && (
                          <div
                            className="mt-3 pt-3 flex items-start gap-2.5"
                            style={{ borderTop: "1px solid rgba(0,174,239,0.15)" }}
                          >
                            <Lightbulb
                              className="w-4 h-4 shrink-0 mt-0.5"
                              style={{ color: "#00AEEF" }}
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <p
                                className="text-[11px] font-bold uppercase tracking-[0.14em] mb-1"
                                style={{ color: "rgba(255,255,255,0.4)" }}
                              >
                                Recommended action
                              </p>
                              <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.8)" }}>
                                {m.insight.action}
                              </p>
                            </div>
                          </div>
                        )}

                        {m.insight && (
                          <p className="mt-2.5 text-[11px]" style={{ color: "rgba(255,255,255,0.3)" }}>
                            Source: {m.insight.basis}
                          </p>
                        )}
                      </div>
                    </div>
                  )
                )}

                {isTyping && (
                  <div className="flex gap-3 items-center">
                    <span
                      aria-hidden="true"
                      className="w-8 h-8 rounded-xl shrink-0 flex items-center justify-center"
                      style={{ background: "rgba(0,174,239,0.15)", border: "1px solid rgba(0,174,239,0.3)" }}
                    >
                      <Bot className="w-4 h-4" style={{ color: "#00AEEF" }} />
                    </span>
                    <span
                      className="flex items-center gap-1.5 px-4 py-3 rounded-2xl rounded-tl-md"
                      style={{
                        background: "rgba(0,174,239,0.07)",
                        border: "1px solid rgba(0,174,239,0.18)",
                      }}
                    >
                      {[0, 1, 2].map((i) => (
                        <span
                          key={i}
                          aria-hidden="true"
                          className="ai-typing-dot w-1.5 h-1.5 rounded-full"
                          style={{ background: "#00AEEF", animation: `zyphra-typing 1s infinite ${i * 0.15}s` }}
                        />
                      ))}
                    </span>
                    <span className="sr-only">Zyphra is composing an answer</span>
                  </div>
                )}
              </div>
            </div>

            <p className="mt-3 text-[11px] leading-relaxed" style={{ color: "rgba(255,255,255,0.3)" }}>
              Illustrative answers from a sample dataset. Figures are representative of the kind of
              analysis Zyphra runs on your own data, not your actual results.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes zyphra-typing {
          0%, 80%, 100% { transform: translateY(0); opacity: 0.35; }
          40% { transform: translateY(-4px); opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .ai-typing-dot { animation: none !important; opacity: 0.6; }
        }
      `}</style>
    </section>
  );
}
