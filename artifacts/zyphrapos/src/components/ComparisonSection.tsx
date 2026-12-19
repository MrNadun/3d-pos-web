import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  ArrowRight,
  Boxes,
  Check,
  CloudUpload,
  MessageCircle,
  Plug,
  RefreshCw,
  Sparkles,
  Store,
  TriangleAlert,
  Users,
  X,
  Zap,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type IconType = React.ComponentType<{ className?: string; style?: React.CSSProperties }>;

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   Foundations â€” why the system ages well
   â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

interface Pillar {
  icon: IconType;
  title: string;
  claim: string;
  detail: string;
  proof: string;
}

const PILLARS: Pillar[] = [
  {
    icon: CloudUpload,
    title: "Local first, cloud when you scale",
    claim: "Start on your own machine, move up without a migration.",
    detail:
      "The Free plan runs locally, so you can put a real business through it before you pay anything. When you move onto a hosted plan, the same records (items, customers, staff, history) come with you rather than being re-keyed, and every plan above Free needs a network connection to sync across branches, devices and channels.",
    proof: "Free plan runs locally; paid plans sync over the network",
  },
  {
    icon: Sparkles,
    title: "AI-native data model",
    claim: "Structured from day one, so insight isn't a retrofit.",
    detail:
      "Items, margins, timestamps, staff and customers are captured in a shape the AI layer can query directly. Nothing has to be re-keyed, tagged or cleaned before forecasting, basket analysis or anomaly detection can run on it.",
    proof: "Demand forecasting and margin analysis from week one",
  },
  {
    icon: Plug,
    title: "Integrations, scoped clearly",
    claim: "Your data can move into the tools you already use.",
    detail:
      "ZyphraPOS is designed around the same records the interface uses. The exact API, MCP or export path is confirmed with you before work begins, and the MCP Server is available as an add-on.",
    proof: "Integration scope agreed during setup",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp as a first-class channel",
    claim: "Receipts, reminders and campaigns on the app your customers use.",
    detail:
      "Invoices, daily owner summaries, credit reminders and broadcasts form part of the product's WhatsApp workflow. The channels, message volumes and add-ons that apply to your business are confirmed during setup.",
    proof: "WhatsApp automation available through optional add-ons",
  },
];

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   Scenarios â€” the same system under real operating pressure
   â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

interface Scenario {
  id: string;
  icon: IconType;
  label: string;
  context: string;
  /** What goes wrong without the system. */
  before: string;
  beforeCost: string;
  /** What ZyphraPOS actually does about it. */
  mechanism: string;
  /** The observable change, with the number. */
  outcome: string;
  metric: string;
}

const SCENARIOS: Scenario[] = [
  {
    id: "stockout",
    icon: TriangleAlert,
    label: "Running out of your best seller",
    context: "Restaurant Â· 61 menu items Â· 12 staff",
    before:
      "Stock is a number someone typed at closing. By the time the count disagrees with reality, the busiest item has already sold out, and it sells out on the busiest day of the week, when you are least able to substitute.",
    beforeCost: "Lost margin on high-demand lines, plus the customers who don't wait for a substitute",
    mechanism:
      "Every sale decrements stock at the point of billing, so the picture is exact between transactions. Zyra then reads consumption rate against supplier lead time and flags the reorder point before it is missed, and tells you which menu items go down with it, so the substitution is planned rather than improvised.",
    outcome: "Reorders triggered on days of cover, not on stockouts",
    metric: "34 of 61 items share sugar, and a single stockout takes most of the menu with it",
  },
  {
    id: "branch",
    icon: Store,
    label: "Adding a second branch",
    context: "Retail Â· 2 locations Â· 6 staff each",
    before:
      "A second location means a second spreadsheet, a second licence and a weekly reconciliation call to find out which branch actually sold what. Transferring stock between them is a phone call and a guess.",
    beforeCost: "Hours a week reconciling figures that should already agree",
    mechanism:
      "Both branches write to one dataset with a branch dimension on every record. Stock, pricing, customers and staff permissions are shared, and a transfer is a recorded movement rather than a verbal agreement, so the second site opens against live figures, not last month's.",
    outcome: "Central visibility from the first day of trading",
    metric: "One dataset, per-branch reporting, transfers recorded as movements",
  },
  {
    id: "credit",
    icon: Users,
    label: "Credit that never comes back",
    context: "Pharmacy & wholesale Â· 4 staff",
    before:
      "Credit lives in a separate book, or in the owner's memory. The person who owes is known, but nobody chases at a consistent interval, so balances age quietly and become uncollectable.",
    beforeCost: "Working capital locked up in balances nobody follows up",
    mechanism:
      "Credit sales attach to the customer record alongside their purchase history, so you can see who owes what and for how long. Reminders are generated on a schedule over WhatsApp from the balance itself, so the message cannot drift out of sync with the ledger, because it is written from it.",
    outcome: "Balances followed up on a schedule, not on memory",
    metric: "142 customers at 45-90 days were identified as worth recovering, worth ~LKR 310,000",
  },
  {
    id: "flash-billing",
    icon: Zap,
    label: "Flash fast billing",
    context: "Hardware Â· 8 staff Â· Saturday peak",
    before:
      "Billing is where the day is won or lost. A sale that takes a minute of hunting for items, keying quantities and working out the total is a minute the queue grows, and a queue that reaches the door is a customer who decides to come back another day, or not at all.",
    beforeCost: "Walkouts at the busiest hour, when demand is already at its highest",
    mechanism:
      "Search by name or barcode, tap the lines onto the bill, and the total, tax and change are on screen without a second of arithmetic, so a full basket is billed in seconds and the queue keeps moving. Every line is written to stock at the moment of sale, so the speed at the counter never costs you an accurate count afterwards.",
    outcome: "Peak-hour throughput set by the cashier, not by the software",
    metric: "Search, bill, take payment and print in one pass, with no second screen",
  },
];

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   Section
   â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function ComparisonSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const scenario = SCENARIOS[active];

  /* Entrance: opacity is set by GSAP, never in the markup, so the content
     stays visible if the script never runs. */
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".diff-reveal",
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.09,
            ease: "power3.out",
            scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
          }
        );
      }, sectionRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  /* Cross-fade the scenario panel only when motion is welcome. */
  useEffect(() => {
    const el = panelRef.current;
    if (!el || prefersReducedMotion()) return;
    gsap.fromTo(
      el,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.35, ease: "power2.out", overwrite: true }
    );
  }, [active]);

  const onTabKeyDown = useCallback((e: React.KeyboardEvent, idx: number) => {
    const last = SCENARIOS.length - 1;
    let next: number | null = null;

    switch (e.key) {
      case "ArrowRight":
      case "ArrowDown":
        next = idx === last ? 0 : idx + 1;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        next = idx === 0 ? last : idx - 1;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = last;
        break;
      default:
        return;
    }

    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="difference"
      aria-labelledby="difference-heading"
      className="world-section scroll-mt-24"
    >
      {/* ambient wash */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 -translate-x-1/2 w-[820px] h-[420px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(0,174,239,0.07) 0%, transparent 70%)" }}
      />

      <div className="world-container relative z-10">
        {/* â”€â”€ Header â”€â”€ */}
        <div className="text-center mb-14 md:mb-20 diff-reveal max-w-3xl mx-auto">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-[0.14em] mb-6"
            style={{
              background: "rgba(0,174,239,0.1)",
              border: "1px solid rgba(0,174,239,0.25)",
              color: "#00AEEF",
            }}
          >
            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
            Why businesses choose ZyphraPOS
          </div>

          <h2
            id="difference-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-5"
          >
            Why Businesses Choose{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #00AEEF, #0066cc)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              ZyphraPOS
            </span>
          </h2>

          <p
            className="text-base sm:text-lg leading-relaxed"
            style={{ color: "rgba(255,255,255,0.55)" }}
          >
            Four foundations that keep working as you add branches, staff and channels, followed by
            four situations where the difference shows up in daily operations.
          </p>
        </div>

        {/* â”€â”€ Foundations â”€â”€ */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mb-16 md:mb-24">
          {PILLARS.map((p) => {
            const Icon = p.icon;
            return (
              <li
                key={p.title}
                className="diff-reveal group relative rounded-2xl p-6 sm:p-7 transition-all duration-300 h-full"
                style={{
                  background: "linear-gradient(165deg, rgba(0,174,239,0.07) 0%, rgba(255,255,255,0.02) 55%)",
                  border: "1px solid rgba(0,174,239,0.18)",
                  boxShadow: "0 18px 44px -28px rgba(0,0,0,0.9)",
                }}
              >
                <span
                  aria-hidden="true"
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-105"
                  style={{
                    background: "rgba(0,174,239,0.14)",
                    border: "1px solid rgba(0,174,239,0.3)",
                  }}
                >
                  <Icon className="w-5 h-5" style={{ color: "#00AEEF" }} />
                </span>

                <h3 className="text-base font-bold mb-1.5" style={{ color: "#fff" }}>
                  {p.title}
                </h3>
                <p className="text-sm font-semibold mb-3" style={{ color: "#00AEEF" }}>
                  {p.claim}
                </p>
                <p
                  className="text-sm leading-relaxed mb-4"
                  style={{ color: "rgba(255,255,255,0.6)" }}
                >
                  {p.detail}
                </p>

                <p
                  className="text-[11px] font-semibold uppercase tracking-[0.12em] pt-4 flex items-center gap-2"
                  style={{ color: "rgba(255,255,255,0.4)", borderTop: "1px solid rgba(255,255,255,0.07)" }}
                >
                  <Check className="w-3.5 h-3.5 shrink-0" style={{ color: "#00dc64" }} aria-hidden="true" />
                  {p.proof}
                </p>
              </li>
            );
          })}
        </ul>

        {/* â”€â”€ Scenario walkthrough â”€â”€ */}
        <div className="diff-reveal max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <p
              className="text-[11px] font-bold uppercase tracking-[0.14em] mb-3"
              style={{ color: "rgba(255,255,255,0.4)" }}
            >
              Under real operating pressure
            </p>
            <h3 className="text-2xl sm:text-3xl font-bold" style={{ color: "#fff" }}>
              Four situations where the difference shows up
            </h3>
          </div>

          {/* Tabs */}
          <div
            role="tablist"
            aria-label="Operating scenarios"
            aria-orientation="horizontal"
            className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 rounded-2xl mb-6"
            style={{ background: "rgba(0,0,0,0.35)", border: "1px solid rgba(255,255,255,0.07)" }}
          >
            {SCENARIOS.map((s, i) => {
              const on = i === active;
              const Icon = s.icon;
              return (
                <button
                  key={s.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  role="tab"
                  id={`diff-tab-${s.id}`}
                  aria-selected={on}
                  aria-controls={`diff-panel-${s.id}`}
                  tabIndex={on ? 0 : -1}
                  data-testid={`btn-scenario-${s.id}`}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onTabKeyDown(e, i)}
                  className="rounded-xl px-3 py-3 text-left transition-all duration-200 min-h-[56px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AEEF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
                  style={{
                    background: on ? "rgba(0,174,239,0.16)" : "transparent",
                    border: `1px solid ${on ? "rgba(0,174,239,0.5)" : "1px solid transparent"}`,
                  }}
                >
                  <Icon
                    className="w-4 h-4 mb-1.5"
                    style={{ color: on ? "#00AEEF" : "rgba(255,255,255,0.4)" }}
                    aria-hidden="true"
                  />
                  <span
                    className="block text-xs font-bold leading-tight"
                    style={{ color: on ? "#00AEEF" : "rgba(255,255,255,0.65)" }}
                  >
                    {s.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Panel */}
          <div
            ref={panelRef}
            role="tabpanel"
            id={`diff-panel-${scenario.id}`}
            aria-labelledby={`diff-tab-${scenario.id}`}
            tabIndex={0}
            className="rounded-3xl p-6 sm:p-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AEEF]"
            style={{
              background: "rgba(8,12,20,0.6)",
              border: "1px solid rgba(0,174,239,0.2)",
              boxShadow: "0 24px 60px -34px rgba(0,0,0,0.95)",
            }}
          >
            <p
              className="text-[11px] font-bold uppercase tracking-[0.14em] mb-1"
              style={{ color: "rgba(255,255,255,0.4)" }}
            >
              {scenario.context}
            </p>
            <h4 className="text-xl sm:text-2xl font-bold mb-6" style={{ color: "#fff" }}>
              {scenario.label}
            </h4>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-4 lg:gap-5 items-start">
              {/* Before */}
              <div
                className="rounded-2xl p-5 h-full"
                style={{ background: "rgba(239,68,68,0.05)", border: "1px solid rgba(239,68,68,0.22)" }}
              >
                <p
                  className="text-[11px] font-bold uppercase tracking-[0.14em] mb-3 flex items-center gap-2"
                  style={{ color: "#f87171" }}
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                  Without it
                </p>
                <p className="text-sm leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.72)" }}>
                  {scenario.before}
                </p>
                <p
                  className="text-xs leading-relaxed pt-4"
                  style={{ color: "rgba(255,255,255,0.45)", borderTop: "1px solid rgba(239,68,68,0.18)" }}
                >
                  <span className="font-bold" style={{ color: "#f87171" }}>
                    Cost:
                  </span>{" "}
                  {scenario.beforeCost}
                </p>
              </div>

              {/* Connector */}
              <div className="flex items-center justify-center lg:self-center lg:px-1" aria-hidden="true">
                <span
                  className="w-9 h-9 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(0,174,239,0.14)", border: "1px solid rgba(0,174,239,0.3)" }}
                >
                  <ArrowRight
                    className="w-4 h-4 rotate-90 lg:rotate-0"
                    style={{ color: "#00AEEF" }}
                  />
                </span>
              </div>

              {/* After */}
              <div
                className="rounded-2xl p-5 h-full"
                style={{
                  background: "rgba(0,174,239,0.07)",
                  border: "1px solid rgba(0,174,239,0.32)",
                  boxShadow: "0 0 28px rgba(0,174,239,0.08)",
                }}
              >
                <p
                  className="text-[11px] font-bold uppercase tracking-[0.14em] mb-3 flex items-center gap-2"
                  style={{ color: "#00AEEF" }}
                >
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  With ZyphraPOS
                </p>
                <p className="text-sm leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.85)" }}>
                  {scenario.mechanism}
                </p>

                <div
                  className="pt-4 flex items-start gap-2.5"
                  style={{ borderTop: "1px solid rgba(0,174,239,0.2)" }}
                >
                  <Boxes className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "#00AEEF" }} aria-hidden="true" />
                  <div className="min-w-0">
                    <p
                      className="text-[11px] font-bold uppercase tracking-[0.12em] mb-1"
                      style={{ color: "rgba(255,255,255,0.4)" }}
                    >
                      Result
                    </p>
                    <p className="text-sm font-semibold" style={{ color: "#fff" }}>
                      {scenario.outcome}
                    </p>
                    <p className="text-xs leading-relaxed mt-1.5" style={{ color: "rgba(255,255,255,0.5)" }}>
                      {scenario.metric}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p
            className="mt-4 text-[11px] leading-relaxed text-center"
            style={{ color: "rgba(255,255,255,0.3)" }}
          >
            Scenarios use a sample dataset. Figures illustrate the kind of analysis and behaviour
            ZyphraPOS provides, not a specific customer's results.
          </p>
        </div>
      </div>
    </section>
  );
}
