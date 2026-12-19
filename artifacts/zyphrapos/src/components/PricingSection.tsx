import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Bell,
  Building2,
  Check,
  Gift,
  HardHat,
  Mail,
  Megaphone,
  MessageCircle,
  Minus,
  Plus,
  Receipt,
  Rocket,
  Server,
  SlidersHorizontal,
  Sparkles,
  Star,
  UserPlus,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { whatsappHref } from "@/lib/site-config";

gsap.registerPlugin(ScrollTrigger);

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   Data
   â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

type Cell = boolean | string;
type PlanIcon = React.ComponentType<{ className?: string; style?: React.CSSProperties }>;

const FEATURE_ROWS = [
  "POS / Billing",
  "Inventory Management",
  "Customer Management",
  "Sales Reports",
  "Cloud Backup",
  "Multiple Users",
  "Branches / Shops",
  "AI Sales Insights",
  "AI Demand Forecasting",
  "AI Assistant",
  "Advanced AI",
  "Priority Support",
  "Custom Workflows",
  "Priority Onboarding",
] as const;

/** Rows shown inside the plan cards (the rest live in the comparison table). */
const CARD_ROWS = [3, 4, 5, 6, 7, 11];

interface Plan {
  id: string;
  name: string;
  tagline: string;
  icon: PlanIcon;
  accent: string;
  rgb: string;
  monthly: number;
  installation: number | null;
  /** How many staff logins this plan includes (Infinity = unlimited). */
  includedUsers: number;
  /** Free plans never bill for extra logins, so the estimate stays at zero. */
  alwaysFree?: boolean;
  badge?: string;
  featured?: boolean;
  cta: string;
  values: Cell[];
}

const PLANS: Plan[] = [
  {
    id: "free",
    name: "Startup / Free",
    tagline: "For eligible startups & testing",
    icon: Gift,
    accent: "#94A3B8",
    rgb: "148,163,184",
    monthly: 0,
    installation: 0,
    includedUsers: 1,
    alwaysFree: true,
    cta: "Start Free",
    values: [true, true, "Basic", "Limited", "Limited", "1", false, false, false, false, false, false, false, false],
  },
  {
    id: "basic",
    name: "Basic",
    tagline: "For small businesses",
    icon: Zap,
    accent: "#22C55E",
    rgb: "34,197,94",
    monthly: 2500,
    installation: 8000,
    includedUsers: 1,
    cta: "Choose Basic",
    values: [true, true, "Basic", "Basic", "Basic", "1", "1 shop", false, false, false, false, false, false, false],
  },
  {
    id: "professional",
    name: "Professional",
    tagline: "For growing businesses",
    icon: Rocket,
    accent: "#00AEEF",
    rgb: "0,174,239",
    monthly: 4500,
    installation: 20000,
    includedUsers: 5,
    badge: "Most Popular",
    featured: true,
    cta: "Choose Professional",
    values: [true, "Advanced", "Advanced", "Advanced", "Cloud", "5", "1 branch", true, true, true, false, true, false, false],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "For larger businesses",
    icon: Building2,
    accent: "#A855F7",
    rgb: "168,85,247",
    monthly: 10000,
    installation: 35000,
    includedUsers: Number.POSITIVE_INFINITY,
    cta: "Talk to Sales",
    values: [
      true,
      "Advanced",
      "Advanced",
      "Advanced",
      "Higher limits",
      "Unlimited",
      "Up to 3",
      true,
      true,
      true,
      true,
      "Dedicated",
      true,
      true,
    ],
  },
];

interface AddOn {
  id: string;
  label: string;
  description: string;
  price: number;
  recurring: boolean;
  icon: PlanIcon;
}

const ADD_ONS: AddOn[] = [
  { id: "wa-agent", label: "WhatsApp Sales Agent", description: "Sells and supports customers inside WhatsApp", price: 10000, recurring: false, icon: MessageCircle },
  { id: "auto-invoice", label: "Invoice / Receipt to WhatsApp", description: "Every bill delivered to the customer automatically", price: 5200, recurring: false, icon: Receipt },
  { id: "daily-report", label: "Daily Sales Report to Owner", description: "Nightly summary straight to your WhatsApp", price: 3200, recurring: false, icon: Sparkles },
  { id: "credit-reminder", label: "Credit Reminders", description: "Chases unpaid credit bills for you", price: 2400, recurring: false, icon: Bell },
  { id: "bulk-sender", label: "Bulk Message Sender", description: "Broadcast campaigns to your customer list", price: 3400, recurring: false, icon: Megaphone },
  { id: "mcp", label: "MCP Server", description: "Plug Zyphra data into Claude and AI tools", price: 15000, recurring: false, icon: Server },
  { id: "gmail", label: "Gmail Support", description: "Email support channel for your team", price: 2800, recurring: false, icon: Mail },
  { id: "loyalty", label: "Loyalty Points", description: "Reward regulars and bring them back", price: 3500, recurring: false, icon: Star },
  { id: "extra-user", label: "Extra User Account", description: "Add another staff login", price: 500, recurring: true, icon: UserPlus },
];

const ADD_ON_GROUPS: { title: string; hint: string; ids: string[] }[] = [
  { title: "WhatsApp & Automation", hint: "Works while you sleep", ids: ["wa-agent", "auto-invoice", "daily-report", "credit-reminder", "bulk-sender"] },
  { title: "AI & Integrations", hint: "For power users", ids: ["mcp", "gmail"] },
  { title: "Customer & Team", hint: "Grow the people side", ids: ["loyalty", "extra-user"] },
];

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   Animated money
   â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

function AnimatedAmount({
  value,
  prefix = "LKR ",
  className,
  style,
}: {
  value: number;
  prefix?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fmt = (n: number) => prefix + Math.round(n).toLocaleString("en-US");

    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce || prev.current === value) {
      prev.current = value;
      el.textContent = fmt(value);
      return;
    }

    const obj = { val: prev.current };
    const tw = gsap.to(obj, {
      val: value,
      duration: 0.5,
      ease: "power2.out",
      onUpdate: () => {
        el.textContent = fmt(obj.val);
      },
      onComplete: () => {
        el.textContent = fmt(value);
      },
    });
    prev.current = value;
    return () => {
      tw.kill();
    };
  }, [value, prefix]);

  return (
    <span ref={ref} className={className} style={style}>
      {prefix}
      {value.toLocaleString("en-US")}
    </span>
  );
}

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   Cell renderer (shared by cards + table)
   â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

function CellView({
  value,
  accent,
  size = "sm",
}: {
  value: Cell;
  accent: string;
  size?: "sm" | "md";
}) {
  const icon = size === "md" ? "w-[18px] h-[18px]" : "w-4 h-4";
  if (value === true) {
    return <Check className={`${icon} shrink-0`} style={{ color: accent }} aria-hidden="true" />;
  }
  if (value === false) {
    return <X className={`${icon} shrink-0`} style={{ color: "rgba(255,255,255,0.18)" }} aria-hidden="true" />;
  }
  const text = size === "md" ? "text-sm" : "text-xs";
  return (
    <span className={`${text} font-semibold leading-tight`} style={{ color: "rgba(255,255,255,0.82)" }}>
      {value}
    </span>
  );
}

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   3D plan card
   â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

function PlanCard({
  plan,
  active,
  onSelect,
}: {
  plan: Plan;
  active: boolean;
  onSelect: (id: string) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const Icon = plan.icon;

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
      gsap.set(el, { transformPerspective: 1200, transformOrigin: "center center" });

      const rotX = gsap.quickTo(el, "rotationX", { duration: 0.4, ease: "power2.out" });
      const rotY = gsap.quickTo(el, "rotationY", { duration: 0.4, ease: "power2.out" });

      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        rotY((px - 0.5) * 14);
        rotX((0.5 - py) * 12);
        el.style.setProperty("--gx", `${px * 100}%`);
        el.style.setProperty("--gy", `${py * 100}%`);
      };
      const onLeave = () => {
        rotX(0);
        rotY(0);
      };

      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
      return () => {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
        gsap.set(el, { rotationX: 0, rotationY: 0 });
      };
    });
    return () => mm.revert();
  }, []);

  const select = () => onSelect(plan.id);

  return (
    <div style={{ perspective: 1400 }} className="h-full">
      <div
        ref={cardRef}
        className="plan-card relative h-full rounded-[22px] p-6 sm:p-7 flex flex-col"
        onClick={select}
        style={{
          transformStyle: "preserve-3d",
          willChange: "transform",
          cursor: "pointer",
          background: `linear-gradient(165deg, rgba(${plan.rgb},0.10) 0%, rgba(255,255,255,0.025) 45%)`,
          border: `1px solid rgba(${plan.rgb},${active ? 0.55 : 0.22})`,
          boxShadow: active
            ? `0 24px 60px -24px rgba(${plan.rgb},0.55), 0 0 0 1px rgba(${plan.rgb},0.25), inset 0 1px 0 rgba(255,255,255,0.07)`
            : `0 18px 44px -28px rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.05)`,
        }}
      >
        {/* pointer glare */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[22px] transition-opacity duration-300"
          style={{
            background:
              "radial-gradient(circle at var(--gx,50%) var(--gy,0%), rgba(255,255,255,0.13), transparent 58%)",
            opacity: active ? 1 : 0.7,
          }}
        />
        {/* top edge light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px"
          style={{
            background: `linear-gradient(90deg, transparent, rgba(${plan.rgb},0.7), transparent)`,
          }}
        />

        {plan.badge && (
          <div
            className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 text-[10px] font-black px-3.5 py-1.5 rounded-full uppercase tracking-[0.14em] whitespace-nowrap"
            style={{
              background: `linear-gradient(135deg, ${plan.accent}, rgba(${plan.rgb},0.72))`,
              color: "#04070d",
              boxShadow: `0 0 18px rgba(${plan.rgb},0.55)`,
            }}
          >
            {plan.badge}
          </div>
        )}

        {/* header */}
        <div className="relative flex items-center gap-3 mb-5" style={{ transform: "translateZ(30px)" }}>
          <div
            className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
            style={{
              background: `rgba(${plan.rgb},0.16)`,
              border: `1px solid rgba(${plan.rgb},0.35)`,
              boxShadow: `inset 0 1px 0 rgba(255,255,255,0.12)`,
            }}
          >
            <Icon className="w-5 h-5" style={{ color: plan.accent }} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="font-extrabold text-lg tracking-tight" style={{ color: "#fff" }}>
              {plan.name}
            </p>
            <p className="text-[11px] truncate" style={{ color: "rgba(255,255,255,0.45)" }}>
              {plan.tagline}
            </p>
          </div>
          {active && (
            <span
              className="ml-auto text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-md shrink-0"
              style={{ background: `rgba(${plan.rgb},0.18)`, color: plan.accent }}
            >
              Selected
            </span>
          )}
        </div>

        {/* price */}
        <div className="relative mb-5 pb-5" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)", transform: "translateZ(45px)" }}>
          <div className="flex items-end gap-1.5">
            {plan.monthly === 0 ? (
              <span className="text-[40px] leading-none font-black" style={{ color: plan.accent }}>
                Free
              </span>
            ) : (
              <>
                <span className="text-[13px] font-semibold mb-1.5" style={{ color: "rgba(255,255,255,0.45)" }}>
                  LKR
                </span>
                <span className="text-[40px] leading-none font-black" style={{ color: plan.accent }}>
                  {plan.monthly.toLocaleString("en-US")}
                </span>
                <span className="text-sm mb-1.5" style={{ color: "rgba(255,255,255,0.4)" }}>
                  /mo
                </span>
              </>
            )}
          </div>
          <p className="text-[11px] mt-2" style={{ color: "rgba(255,255,255,0.42)" }}>
            {plan.installation === null
              ? "Installation: custom quote"
              : plan.installation === 0
              ? "No installation fee"
              : `+ LKR ${plan.installation.toLocaleString("en-US")} installation (one-time)`}
          </p>
        </div>

        {/* included line */}
        <p
          className="relative text-[11px] font-semibold uppercase tracking-wider mb-3"
          style={{ color: "rgba(255,255,255,0.35)", transform: "translateZ(25px)" }}
        >
          Includes
        </p>

        <ul className="relative space-y-2.5 mb-6 flex-1" style={{ transform: "translateZ(20px)" }}>
          {CARD_ROWS.map((i) => {
            const value = plan.values[i];
            return (
              <li key={FEATURE_ROWS[i]} className="flex items-center gap-2.5 text-[13px]">
                <CellView value={value} accent={plan.accent} />
                <span style={{ color: value === false ? "rgba(255,255,255,0.32)" : "rgba(255,255,255,0.85)" }}>
                  {FEATURE_ROWS[i]}
                </span>
              </li>
            );
          })}
          <li className="flex items-center gap-2.5 text-[13px] pt-1" style={{ color: "rgba(255,255,255,0.55)" }}>
            <Check className="w-4 h-4 shrink-0" style={{ color: plan.accent }} aria-hidden="true" />
            POS Billing &amp; Inventory
          </li>
        </ul>

        <button
          type="button"
          data-testid={`btn-plan-${plan.id}`}
          aria-pressed={active}
          onClick={(e) => {
            e.stopPropagation();
            select();
            const target = document.getElementById("plan-builder");
            if (target) {
              const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
              target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
            }
          }}
          className="relative w-full py-3.5 px-5 rounded-xl font-bold text-sm transition-all duration-200 min-h-[46px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
          style={{
            transform: "translateZ(40px)",
            ...(active
              ? {
                  background: `linear-gradient(135deg, ${plan.accent}, rgba(${plan.rgb},0.7))`,
                  color: "#04070d",
                  boxShadow: `0 10px 26px -10px rgba(${plan.rgb},0.8)`,
                }
              : {
                  background: "rgba(255,255,255,0.04)",
                  border: `1px solid rgba(${plan.rgb},0.4)`,
                  color: plan.accent,
                }),
          }}
        >
          {active ? "Selected, edit below" : plan.cta}
        </button>
      </div>
    </div>
  );
}

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   Main section
   â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

interface Line {
  key: string;
  label: string;
  sub?: string;
  amount: number;
  recurring: boolean;
  custom?: boolean;
}

export function PricingSection() {
  const [planId, setPlanId] = useState("professional");
  const [addons, setAddons] = useState<Record<string, boolean>>({});
  const [staff, setStaff] = useState(3);
  const sectionRef = useRef<HTMLElement>(null);

  const plan = useMemo(() => PLANS.find((p) => p.id === planId) ?? PLANS[2], [planId]);

  /** Logins the chosen plan doesn't cover â€” Enterprise is unlimited. */
  const extraUsers = useMemo(
    () => (Number.isFinite(plan.includedUsers) ? Math.max(0, staff - plan.includedUsers) : 0),
    [staff, plan]
  );

  /** Free plans cover every login at no charge, so extra logins cost nothing. */
  const billableExtraUsers = plan.alwaysFree ? 0 : extraUsers;

  /** Extra accounts are added automatically; everything else is user-toggled. */
  const selectedAddOns = useMemo(
    () => ADD_ONS.filter((a) => (a.id === "extra-user" ? billableExtraUsers > 0 : addons[a.id])),
    [addons, billableExtraUsers]
  );
  const addOnCount = selectedAddOns.length;

  /** Cheapest plan whose included logins cover this team size. */
  const recommended = useMemo(
    () => PLANS.find((p) => staff <= p.includedUsers) ?? PLANS[PLANS.length - 1],
    [staff]
  );

  const lines: Line[] = useMemo(() => {
    const out: Line[] = [
      { key: "plan", label: `${plan.name} plan`, sub: "Billed monthly", amount: plan.monthly, recurring: true },
    ];
    out.push(
      plan.installation === null
        ? { key: "install", label: "Installation & setup", sub: "Custom quote", amount: 0, recurring: false, custom: true }
        : { key: "install", label: "Installation & setup", sub: "One-time", amount: plan.installation, recurring: false }
    );
    selectedAddOns.forEach((a) => {
      out.push(
        a.id === "extra-user"
          ? {
              key: a.id,
              label: a.label,
              sub: `Ã— ${billableExtraUsers}`,
              amount: a.price * billableExtraUsers,
              recurring: true,
            }
          : { key: a.id, label: a.label, amount: a.price, recurring: a.recurring }
      );
    });
    return out;
  }, [plan, selectedAddOns, billableExtraUsers]);

  const monthlyTotal = lines.filter((l) => l.recurring).reduce((s, l) => s + l.amount, 0);
  const oneTimeTotal = lines.filter((l) => !l.recurring).reduce((s, l) => s + l.amount, 0);
  const firstPayment = monthlyTotal + oneTimeTotal;
  /** First payment covers month 1, so year 1 = first payment + 11 more months. */
  const yearOne = firstPayment + monthlyTotal * 11;

  const addOnOneTime = selectedAddOns.filter((a) => !a.recurring).reduce((s, a) => s + a.price, 0);
  const addOnMonthly = selectedAddOns
    .filter((a) => a.recurring)
    .reduce((s, a) => s + a.price * (a.id === "extra-user" ? billableExtraUsers : 1), 0);

  const toggle = (id: string) => setAddons((prev) => ({ ...prev, [id]: !prev[id] }));
  const clearAll = () => setAddons({});

  /* entrance animations */
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".plan-card",
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
          }
        );
        gsap.fromTo(
          ".compare-card",
          { opacity: 0, y: 34 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: ".compare-card", start: "top 82%" },
          }
        );
        gsap.fromTo(
          ".builder-card",
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: ".builder-card", start: "top 82%" },
          }
        );
      }, sectionRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  /* WhatsApp quote */
  const quoteHref = useMemo(() => {
    const rows = [
      "Hi ZyphraPOS! I'd like a quote for this setup.",
      "",
      `Plan: ${plan.name}, ${plan.monthly === 0 ? "free" : `LKR ${plan.monthly.toLocaleString("en-US")}/mo`}`,
      `Staff logins: ${staff}`,
      plan.installation === null
        ? "Installation: custom quote"
        : `Installation: LKR ${plan.installation.toLocaleString("en-US")} (one-time)`,
    ];
    if (selectedAddOns.length) {
      rows.push("", "Add-ons:");
      selectedAddOns.forEach((a) => {
const qty = a.id === "extra-user" ? ` Ã— ${billableExtraUsers}` : "";
        rows.push(
          `â€¢ ${a.label}${qty}: LKR ${a.price.toLocaleString("en-US")}${a.recurring ? "/mo" : " one-time"}`
        );
      });
    }
    rows.push(
      "",
      `First payment: ${firstPayment === 0 ? "Free, LKR 0" : `LKR ${firstPayment.toLocaleString("en-US")}`}`
    );
    if (monthlyTotal > 0) rows.push(`Then: LKR ${monthlyTotal.toLocaleString("en-US")}/month`);
    if (yearOne > 0) rows.push(`Rough year 1 total: LKR ${yearOne.toLocaleString("en-US")}`);
    return whatsappHref(rows.join("\n"));
  }, [plan, staff, selectedAddOns, billableExtraUsers, firstPayment, monthlyTotal, yearOne]);

  return (
    <section ref={sectionRef} id="pricing" className="world-section scroll-mt-24">
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[460px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(0,174,239,0.07) 0%, transparent 70%)" }}
      />

      <div className="world-container relative z-10">
        {/* â”€â”€ Header â”€â”€ */}
        <div className="text-center mb-14">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
            style={{ background: "rgba(0,174,239,0.1)", border: "1px solid rgba(0,174,239,0.25)", color: "#00AEEF" }}
          >
            <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
            Plans &amp; Pricing
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-4" style={{ color: "#fff" }}>
            Start free.{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #00AEEF, #0066cc)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Scale when you're ready.
            </span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl" style={{ color: "rgba(255,255,255,0.45)" }}>
            Transparent monthly pricing, one-time installation, and modular add-ons, with no lock-in.
          </p>
        </div>

        {/* â”€â”€ Draft pricing notice â”€â”€ */}
        <div
          className="relative mx-auto max-w-4xl mb-12 overflow-hidden rounded-2xl px-5 py-4 sm:px-6 sm:py-4 flex flex-col sm:flex-row sm:items-center gap-4 text-left"
          style={{
            background:
              "linear-gradient(135deg, rgba(245,179,1,0.09) 0%, rgba(0,174,239,0.05) 100%)",
            border: "1px dashed rgba(245,179,1,0.42)",
            boxShadow: "inset 0 0 46px rgba(245,179,1,0.04)",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              opacity: 0.12,
              backgroundImage:
                "linear-gradient(rgba(245,179,1,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(245,179,1,0.5) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
              maskImage:
                "linear-gradient(90deg, transparent, #000 18%, #000 82%, transparent)",
              WebkitMaskImage:
                "linear-gradient(90deg, transparent, #000 18%, #000 82%, transparent)",
            }}
          />

          <span
            className="relative shrink-0 self-start sm:self-center -rotate-6 select-none rounded-md px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.22em]"
            style={{
              color: "#f5b301",
              border: "2px solid rgba(245,179,1,0.72)",
              background: "rgba(245,179,1,0.06)",
              boxShadow: "inset 0 0 14px rgba(245,179,1,0.22)",
            }}
          >
            Draft
          </span>

          <div className="relative flex items-start gap-3 min-w-0 flex-1">
            <HardHat
              className="w-5 h-5 mt-0.5 shrink-0"
              style={{ color: "#f5b301" }}
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="font-bold text-sm" style={{ color: "#f8e7b3" }}>
                Pricing is still being finalized
              </p>
              <p
                className="text-[13px] leading-relaxed mt-0.5"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                These prices, plan limits and add-ons are indicative and may change
                before launch. Message us for a firm, current quote.
              </p>
            </div>
          </div>

          <a
            href={whatsappHref(
              "Hi ZyphraPOS! I'd like a firm quote â€” I understand pricing is still being finalized."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="relative shrink-0 inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold transition-colors duration-200"
            style={{
              background: "rgba(245,179,1,0.14)",
              border: "1px solid rgba(245,179,1,0.45)",
              color: "#f7d47a",
            }}
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            Get a firm quote
          </a>
        </div>

        {/* â”€â”€ 3D plan cards â”€â”€ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-6 mb-20 items-stretch">
          {PLANS.map((p) => (
            <PlanCard key={p.id} plan={p} active={p.id === planId} onSelect={setPlanId} />
          ))}
        </div>

        {/* â”€â”€ Comparison table â”€â”€ */}
        <div className="compare-card mb-20">
          <div className="flex items-end justify-between gap-4 mb-5">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold" style={{ color: "#fff" }}>
                Compare every feature
              </h3>
              <p className="text-sm mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>
                The highlighted column follows the plan you pick above.
              </p>
            </div>
            <span className="text-xs xl:hidden shrink-0" style={{ color: "rgba(255,255,255,0.35)" }}>
              Scroll â†’
            </span>
          </div>

          <div
            className="overflow-x-auto rounded-2xl"
            style={{ border: "1px solid rgba(255,255,255,0.09)", background: "hsl(var(--card))" }}
          >
            <table className="w-full min-w-[760px] text-sm border-collapse">
              <caption className="sr-only">Feature comparison across ZyphraPOS plans</caption>
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="sticky left-0 z-10 text-left font-semibold px-5 py-4 text-xs uppercase tracking-wider"
                    style={{
                      background: "hsl(var(--card))",
                      color: "rgba(255,255,255,0.45)",
                      borderBottom: "1px solid rgba(255,255,255,0.09)",
                      minWidth: 220,
                    }}
                  >
                    Feature
                  </th>
                  {PLANS.map((p) => (
                    <th
                      key={p.id}
                      scope="col"
                      className="px-4 py-4 text-center font-bold text-[13px] whitespace-nowrap"
                      style={{
                        color: p.accent,
                        background: p.id === planId ? `rgba(${p.rgb},0.10)` : "transparent",
                        borderBottom: "1px solid rgba(255,255,255,0.09)",
                        borderLeft: "1px solid rgba(255,255,255,0.06)",
                      }}
                    >
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {FEATURE_ROWS.map((label, i) => (
                  <tr key={label}>
                    <th
                      scope="row"
                      className="sticky left-0 z-10 text-left font-medium px-5 py-3.5 text-[13px]"
                      style={{
                        background: "hsl(var(--card))",
                        color: "rgba(255,255,255,0.72)",
                        borderBottom: "1px solid rgba(255,255,255,0.055)",
                      }}
                    >
                      {label}
                    </th>
                    {PLANS.map((p) => (
                      <td
                        key={p.id}
                        className="px-4 py-3.5 text-center align-middle"
                        style={{
                          background: p.id === planId ? `rgba(${p.rgb},0.07)` : "transparent",
                          borderLeft: "1px solid rgba(255,255,255,0.06)",
                          borderBottom: "1px solid rgba(255,255,255,0.055)",
                        }}
                      >
                        <span className="inline-flex items-center justify-center gap-1.5">
                          <CellView value={p.values[i]} accent={p.accent} size="md" />
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* â”€â”€ Builder + calculator â”€â”€ */}
        <div id="plan-builder" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 items-start">
          <div
            className="builder-card rounded-3xl overflow-hidden"
            style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow: "0 0 60px rgba(0,0,0,0.4)",
            }}
          >
            {/* builder header */}
            <div
              className="px-5 sm:px-8 py-6"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.07)", background: "rgba(0,174,239,0.04)" }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "rgba(0,174,239,0.15)", border: "1px solid rgba(0,174,239,0.3)" }}
                >
                  <SlidersHorizontal className="w-5 h-5" style={{ color: "#00AEEF" }} aria-hidden="true" />
                </div>
                <div>
                  <p className="font-bold" style={{ color: "#fff" }}>
                    Configure your plan
                  </p>
                  <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                    Pick a base plan, then bolt on only what you need.
                  </p>
                </div>
              </div>

              {/* plan segmented control */}
              <div
                className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 rounded-2xl"
                style={{ background: "rgba(0,0,0,0.35)", border: "1px solid rgba(255,255,255,0.07)" }}
                role="group"
                aria-label="Choose a base plan"
              >
                {PLANS.map((p) => {
                  const on = p.id === planId;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPlanId(p.id)}
                      aria-pressed={on}
                      data-testid={`pick-${p.id}`}
                      className="rounded-xl px-3 py-3 text-left transition-all duration-200 min-h-[46px] focus-visible:outline-none focus-visible:ring-2"
                      style={{
                        background: on ? `rgba(${p.rgb},0.16)` : "transparent",
                        border: on ? `1px solid rgba(${p.rgb},0.5)` : "1px solid transparent",
                      }}
                    >
                      <span
                        className="block text-[13px] font-bold"
                        style={{ color: on ? p.accent : "rgba(255,255,255,0.6)" }}
                      >
                        {p.name.split(" / ")[0]}
                      </span>
                      <span className="block text-[11px]" style={{ color: "rgba(255,255,255,0.4)" }}>
                        {p.monthly === 0 ? "Free" : `LKR ${p.monthly.toLocaleString("en-US")}/mo`}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* team size â†’ drives the extra-login cost */}
              <div
                className="mt-5 pt-5"
                style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
                role="group"
                aria-labelledby="staff-label"
              >
                <span
                  id="staff-label"
                  className="block text-[11px] font-semibold uppercase tracking-wider mb-2.5"
                  style={{ color: "rgba(255,255,255,0.45)" }}
                >
                  How many people will use ZyphraPOS?
                </span>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-3 justify-between">
                  <div
                    className="flex items-center gap-1 rounded-xl p-1.5 shrink-0"
                    style={{ background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.14)" }}
                  >
                    <button
                      type="button"
                      onClick={() => setStaff((n) => Math.max(1, n - 1))}
                      disabled={staff <= 1}
                      aria-label="Fewer users"
                      className="w-10 h-10 rounded-lg flex items-center justify-center transition-colors duration-150 hover:bg-white/10 disabled:opacity-30"
                      style={{ color: "#fff", cursor: staff <= 1 ? "not-allowed" : "pointer" }}
                    >
                      <Minus className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <output
                      className="w-12 text-center text-lg font-black tabular-nums"
                      style={{ color: "#00AEEF" }}
                      aria-live="polite"
                    >
                      {staff}
                    </output>
                    <button
                      type="button"
                      onClick={() => setStaff((n) => Math.min(50, n + 1))}
                      disabled={staff >= 50}
                      aria-label="More users"
                      className="w-10 h-10 rounded-lg flex items-center justify-center transition-colors duration-150 hover:bg-white/10 disabled:opacity-30"
                      style={{ color: "#fff", cursor: staff >= 50 ? "not-allowed" : "pointer" }}
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <p className="text-xs" style={{ color: "rgba(255,255,255,0.45)" }}>
                    {staff} login{staff > 1 ? "s" : ""} needed Â·{" "}
                    {plan.alwaysFree ? (
                      <span style={{ color: plan.accent }}>free on every plan tier, no extra cost</span>
                    ) : (
                      <>
                        {plan.name} includes{" "}
                        {Number.isFinite(plan.includedUsers) ? plan.includedUsers : "unlimited"}
                        {extraUsers > 0 && (
                          <span style={{ color: "#00AEEF" }}>
                            {" "}
                            Â· +{extraUsers} extra @ LKR 500/mo
                          </span>
                        )}
                      </>
                    )}
                  </p>
                </div>

                {/* recommendation */}
                {recommended.id !== planId ? (
                  <div
                    className="mt-4 flex flex-wrap items-center gap-3 justify-between rounded-xl px-4 py-3"
                    style={{
                      background: `rgba(${recommended.rgb},0.1)`,
                      border: `1px solid rgba(${recommended.rgb},0.35)`,
                    }}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Sparkles className="w-4 h-4 shrink-0" style={{ color: recommended.accent }} aria-hidden="true" />
                      <p className="text-[13px]" style={{ color: "rgba(255,255,255,0.8)" }}>
                        <span style={{ color: recommended.accent, fontWeight: 700 }}>{recommended.name}</span> covers your{" "}
                        {staff} users
                        {billableExtraUsers > 0 && (
                          <>
                            {" "}
                            and saves LKR {(billableExtraUsers * 500).toLocaleString("en-US")}/mo on extra logins
                          </>
                        )}
                        {plan.alwaysFree && ", though this plan already costs nothing"}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPlanId(recommended.id)}
                      className="text-xs font-bold px-3.5 py-2 rounded-lg shrink-0 transition-opacity duration-150 hover:opacity-90"
                      style={{ background: recommended.accent, color: "#04070d" }}
                    >
                      Switch to {recommended.name}
                    </button>
                  </div>
                ) : (
                  <p className="mt-4 flex items-center gap-2 text-[13px]" style={{ color: "rgba(255,255,255,0.5)" }}>
                    <Check className="w-4 h-4 shrink-0" style={{ color: recommended.accent }} aria-hidden="true" />
                    <span>
                      {plan.name} covers all {staff} user{staff > 1 ? "s" : ""}
                      {billableExtraUsers > 0
                        ? `, ${billableExtraUsers} extra login${billableExtraUsers > 1 ? "s" : ""} added at LKR 500/mo`
                        : plan.alwaysFree
                        ? ", free forever, no charges at all"
                        : ""}
                    </span>
                  </p>
                )}
              </div>
            </div>

            {/* add-on groups */}
            <div className="p-5 sm:p-8 space-y-8">
              {ADD_ON_GROUPS.map((group) => (
                <div key={group.title}>
                  <div className="flex items-baseline justify-between gap-3 mb-3.5">
                    <h4 className="text-sm font-bold uppercase tracking-wider" style={{ color: "rgba(255,255,255,0.6)" }}>
                      {group.title}
                    </h4>
                    <span className="text-[11px]" style={{ color: "rgba(255,255,255,0.3)" }}>
                      {group.hint}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                    {group.ids.map((id) => {
                      const addon = ADD_ONS.find((a) => a.id === id)!;
                      const isAuto = addon.id === "extra-user";
                      const on = isAuto ? extraUsers > 0 : !!addons[addon.id];
                      const isFreeExtra = isAuto && plan.alwaysFree;
                      const Icon = addon.icon;
                      return (
                        <div
                          key={addon.id}
                          data-testid={`addon-${addon.id}`}
                          className="relative rounded-2xl p-4 transition-all duration-200 flex flex-col"
                          style={{
                            background: on ? "rgba(0,174,239,0.09)" : "rgba(255,255,255,0.03)",
                            border: on ? "1px solid rgba(0,174,239,0.45)" : "1px solid rgba(255,255,255,0.07)",
                            boxShadow: on ? "0 0 22px rgba(0,174,239,0.12)" : "none",
                          }}
                        >
                          {!isAuto && (
                            <button
                              type="button"
                              onClick={() => toggle(addon.id)}
                              aria-pressed={on}
                              className="absolute inset-0 rounded-2xl z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AEEF]"
                              style={{ cursor: "pointer" }}
                              aria-label={`${on ? "Remove" : "Add"} ${addon.label}`}
                            />
                          )}
                          <div className="relative flex items-start gap-3 pointer-events-none">
                            <div
                              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                              style={{
                                background: on ? "rgba(0,174,239,0.2)" : "rgba(255,255,255,0.05)",
                                border: `1px solid ${on ? "rgba(0,174,239,0.4)" : "rgba(255,255,255,0.09)"}`,
                              }}
                            >
                              <Icon
                                className="w-4 h-4"
                                style={{ color: on ? "#00AEEF" : "rgba(255,255,255,0.5)" }}
                                aria-hidden="true"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p
                                className="font-semibold text-[13px] leading-snug"
                                style={{ color: on ? "#fff" : "rgba(255,255,255,0.78)" }}
                              >
                                {addon.label}
                              </p>
                              <p className="text-[11px] mt-0.5 leading-snug" style={{ color: "rgba(255,255,255,0.35)" }}>
                                {addon.description}
                              </p>
                            </div>
                            <span
                              className="w-5 h-5 rounded-md flex items-center justify-center shrink-0"
                              style={{
                                background: on ? "#00AEEF" : "rgba(255,255,255,0.08)",
                                border: on ? "none" : "1px solid rgba(255,255,255,0.14)",
                              }}
                            >
                              {on ? (
                                <Check className="w-3 h-3" style={{ color: "#04070d" }} aria-hidden="true" />
                              ) : (
                                <Plus className="w-3 h-3" style={{ color: "rgba(255,255,255,0.45)" }} aria-hidden="true" />
                              )}
                            </span>
                          </div>

                          <div className="relative flex items-center justify-between gap-2 mt-3 pointer-events-none">
                            {isAuto ? (
                              <span
                                className="text-[13px] font-bold"
                                style={{ color: on ? "#00AEEF" : "rgba(255,255,255,0.45)" }}
                              >
                                {isFreeExtra ? (
                                  <span className="font-semibold" style={{ color: plan.accent }}>
                                    Free
                                    <span className="font-medium text-[11px]">
                                      {" "}
                                      Â· {extraUsers} extra login{extraUsers > 1 ? "s" : ""} at no cost
                                    </span>
                                  </span>
                                ) : on ? (
                                  <>
                                    LKR {(addon.price * extraUsers).toLocaleString("en-US")}
                                    <span className="font-medium text-[11px]">
                                      /mo Â· {extraUsers} extra login{extraUsers > 1 ? "s" : ""}
                                    </span>
                                  </>
                                ) : (
                                  <span className="font-medium text-[12px]" style={{ color: "rgba(255,255,255,0.4)" }}>
                                    Included: your plan covers them
                                  </span>
                                )}
                              </span>
                            ) : (
                              <span
                                className="text-[13px] font-bold"
                                style={{ color: on ? "#00AEEF" : "rgba(255,255,255,0.45)" }}
                              >
                                LKR {addon.price.toLocaleString("en-US")}
                                <span className="font-medium text-[11px]">
                                  {addon.recurring ? "/mo each" : " one-time"}
                                </span>
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}

              {/* custom work note */}
              <div
                className="rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center gap-4 justify-between"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px dashed rgba(255,255,255,0.16)" }}
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
                  >
                    <Wrench className="w-4 h-4" style={{ color: "rgba(255,255,255,0.6)" }} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-[13px]" style={{ color: "#fff" }}>
                      Customization work
                    </p>
                    <p className="text-[11px] mt-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>
                      Anything not listed above is scoped and quoted per request, with no fixed fee.
                    </p>
                  </div>
                </div>
                <a
                  href={whatsappHref(
                    "Hi ZyphraPOS! I'd like a quote for some customization work."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 text-xs font-bold px-4 py-2.5 rounded-xl text-center transition-colors duration-200"
                  style={{ border: "1px solid rgba(255,255,255,0.18)", color: "rgba(255,255,255,0.8)" }}
                >
                  Request a quote
                </a>
              </div>
            </div>
          </div>

          {/* â”€â”€ Live summary â”€â”€ */}
          <aside
            className="builder-card lg:sticky lg:top-24 rounded-3xl overflow-hidden"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.1)",
              boxShadow: "0 24px 60px -30px rgba(0,0,0,0.95)",
            }}
          >
            <div
              className="px-6 py-5 flex items-center justify-between gap-3"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.08)", background: "rgba(0,174,239,0.05)" }}
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4" style={{ color: "#00AEEF" }} aria-hidden="true" />
                <p className="font-bold text-sm" style={{ color: "#fff" }}>
                  Your estimate
                </p>
              </div>
              {addOnCount > 0 && (
                <button
                  type="button"
                  onClick={clearAll}
                  className="text-[11px] px-2.5 py-1.5 rounded-lg transition-colors duration-200 hover:text-white"
                  style={{ color: "rgba(255,255,255,0.45)", border: "1px solid rgba(255,255,255,0.12)" }}
                >
                  Clear add-ons
                </button>
              )}
            </div>

            <div className="px-6 py-5" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
              <p className="text-[11px] uppercase tracking-wider mb-1" style={{ color: "rgba(255,255,255,0.4)" }}>
                First payment today
              </p>
              {firstPayment === 0 ? (
                <span
                  className="block text-[34px] leading-none font-black"
                  style={{ color: "#00AEEF" }}
                >
                  Free
                </span>
              ) : (
                <AnimatedAmount
                  value={firstPayment}
                  className="block text-[34px] leading-none font-black"
                  style={{ color: "#00AEEF" }}
                />
              )}
              <p className="text-xs mt-2" style={{ color: "rgba(255,255,255,0.45)" }}>
                {monthlyTotal > 0 ? (
                  <>
                    Then <span style={{ color: "rgba(255,255,255,0.85)" }}>LKR {monthlyTotal.toLocaleString("en-US")}</span>
                    /month Â· setup LKR {oneTimeTotal.toLocaleString("en-US")} one-time
                  </>
                ) : (
                  "Free forever, nothing to pay"
                )}
              </p>

              {/* rough 12-month figure */}
              <div
                className="mt-3 flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                <span className="text-[11px] uppercase tracking-wider" style={{ color: "rgba(255,255,255,0.45)" }}>
                  Rough year 1
                </span>
                {yearOne === 0 ? (
                  <span className="text-sm font-black" style={{ color: "rgba(255,255,255,0.9)" }}>
                    Free
                  </span>
                ) : (
                  <AnimatedAmount
                    value={yearOne}
                    className="text-sm font-black tabular-nums"
                    style={{ color: "rgba(255,255,255,0.9)" }}
                  />
                )}
              </div>
            </div>

            <ul className="px-6 py-4 space-y-2.5 max-h-[260px] overflow-y-auto">
              {lines.map((l) => (
                <li key={l.key} className="flex items-start justify-between gap-3 text-[13px]">
                  <span className="min-w-0" style={{ color: "rgba(255,255,255,0.7)" }}>
                    {l.label}
                    {l.sub && (
                      <span className="ml-1 text-[11px]" style={{ color: "rgba(255,255,255,0.35)" }}>
                        {l.sub}
                      </span>
                    )}
                  </span>
                  <span className="shrink-0 font-semibold tabular-nums" style={{ color: "rgba(255,255,255,0.85)" }}>
                    {l.custom ? (
                      "Custom"
                    ) : l.amount === 0 ? (
                      "Free"
                    ) : (
                      <>
                        LKR {l.amount.toLocaleString("en-US")}
                        {l.recurring && <span style={{ color: "rgba(255,255,255,0.4)" }}>/mo</span>}
                      </>
                    )}
                  </span>
                </li>
              ))}
              {addOnCount > 0 && (
                <li
                  className="flex items-center justify-between gap-3 text-[12px] pt-2.5"
                  style={{ borderTop: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.5)" }}
                >
                  <span>
                    {addOnCount} add-on{addOnCount > 1 ? "s" : ""}
                  </span>
                  <span className="font-semibold tabular-nums">
                    {addOnOneTime > 0 && <>LKR {addOnOneTime.toLocaleString("en-US")} setup</>}
                    {addOnOneTime > 0 && addOnMonthly > 0 && " Â· "}
                    {addOnMonthly > 0 && <>LKR {addOnMonthly.toLocaleString("en-US")}/mo</>}
                  </span>
                </li>
              )}
            </ul>

            <div className="px-6 pb-6 space-y-2.5">
              <a
                href={quoteHref}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="btn-quote-whatsapp"
                className="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-sm transition-all duration-200 min-h-[46px]"
                style={{
                  background: "linear-gradient(135deg, #25D366, #1da851)",
                  color: "#fff",
                  boxShadow: "0 12px 30px -12px rgba(37,211,102,0.7)",
                }}
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Get this quote on WhatsApp
              </a>
              <a
                  href={whatsappHref(
                    "Hi! I'd like to book a free demo of ZyphraPOS for my business."
                  )}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="btn-custom-plan-demo"
                className="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-sm transition-all duration-200 min-h-[46px]"
                style={{
                  background: "linear-gradient(135deg, #00AEEF, #0066cc)",
                  color: "#fff",
                  boxShadow: "0 12px 30px -12px rgba(0,174,239,0.7)",
                }}
              >
                Book a free demo
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <p className="text-[11px] text-center leading-relaxed" style={{ color: "rgba(255,255,255,0.35)" }}>
                Prices in LKR, exclusive of taxes. Indicative and subject to change before launch.
                Customization work is quoted separately.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

