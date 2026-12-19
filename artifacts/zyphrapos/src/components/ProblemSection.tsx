import React, { useEffect, useRef, useState } from "react";
import { ChefHat, ShoppingBag, Pill, Wrench, TrendingDown, AlertCircle, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { whatsappHref } from "@/lib/site-config";
import { ZyraCharacter } from "@/components/ZyraCharacter";

gsap.registerPlugin(ScrollTrigger);

interface Preset { icon: React.ElementType; label: string; type: string; sales: number; story: string; }
const presets: Preset[] = [
  { icon: ChefHat, label: "Restaurant", type: "Restaurant", sales: 850000, story: "Example profile: a restaurant with LKR 850,000 in monthly sales." },
  { icon: ShoppingBag, label: "Retail Store", type: "Retail", sales: 1200000, story: "Example profile: a retail store with LKR 1.2M in monthly sales." },
  { icon: Pill, label: "Pharmacy", type: "Pharmacy", sales: 650000, story: "Example profile: a pharmacy with LKR 650,000 in monthly sales." },
  { icon: Wrench, label: "Hardware", type: "Hardware", sales: 980000, story: "Example profile: a hardware store with LKR 980,000 in monthly sales." },
];
type AssumptionKey = "inventory" | "repeat" | "operations";
interface Assumption { key: AssumptionKey; label: string; color: string; reason: string; }
const ASSUMPTIONS: Assumption[] = [
  { key: "inventory", label: "Inventory loss", color: "#ef4444", reason: "Expired stock, theft, miscounts or supplier discrepancies" },
  { key: "repeat", label: "Missed repeat visits", color: "#f97316", reason: "No follow-up, no loyalty programme, customers don't return" },
  { key: "operations", label: "Operational inefficiency", color: "#eab308", reason: "Manual billing errors, staff downtime, duplicate orders" },
];
const DEFAULT_RATES: Record<AssumptionKey, number> = { inventory: 3, repeat: 8, operations: 5 };
const prefersReducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function ProblemSection() {
  const [sales, setSales] = useState(500000);
  const [type, setType] = useState("Retail");
  const [activePreset, setActivePreset] = useState<number | null>(null);
  const [rates, setRates] = useState<Record<AssumptionKey, number>>(DEFAULT_RATES);
  const totalRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const prevTotalRef = useRef(0);

  const amounts = { inventory: Math.round((sales * rates.inventory) / 100), repeat: Math.round((sales * rates.repeat) / 100), operations: Math.round((sales * rates.operations) / 100) };
  const totalLoss = amounts.inventory + amounts.repeat + amounts.operations;
  const annualLoss = totalLoss * 12;

  useEffect(() => {
    if (prefersReducedMotion()) { if (totalRef.current) totalRef.current.textContent = "LKR " + totalLoss.toLocaleString(); prevTotalRef.current = totalLoss; return; }
    const obj = { val: prevTotalRef.current };
    const tween = gsap.to(obj, { val: totalLoss, duration: 0.6, ease: "power2.out", snap: { val: 1 }, onUpdate: () => { if (totalRef.current) totalRef.current.textContent = "LKR " + Math.round(obj.val).toLocaleString(); } });
    prevTotalRef.current = totalLoss;
    return () => { tween.kill(); };
  }, [totalLoss]);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({ trigger: sectionRef.current, start: "top 72%", once: true, onEnter: () => { gsap.fromTo(".problem-reveal", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.65, stagger: 0.1, ease: "power3.out" }); } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const applyPreset = (idx: number) => { const p = presets[idx]; setActivePreset(idx); setSales(p.sales); setType(p.type); };
  const updateRate = (key: AssumptionKey, value: number) => { setRates((prev) => ({ ...prev, [key]: value })); };
  const activeStory = activePreset !== null ? presets[activePreset].story : null;

  return (
    <section ref={sectionRef} id="problem" className="world-section scroll-mt-24">
      <div className="world-container">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 items-end mb-10 problem-reveal">
          <div>
            <p className="world-eyebrow"><TrendingDown className="w-3.5 h-3.5" />Profit leak estimator</p>
            <h2 className="world-h2">Where is your money <span className="text-[#f87171]">disappearing?</span></h2>
            <p className="world-lead mt-5">Adjust your revenue and assumptions. This is a planning tool, not a forecast of ZyphraPOS results.</p>
          </div>
          <div className="hidden lg:flex justify-end"><ZyraCharacter speech="Let's find the leak before it grows." pose="thinking" size={92} /></div>
        </div>

        <div className="flex flex-wrap gap-3 mb-8 problem-reveal">
          {presets.map((p, idx) => { const Icon = p.icon; const isActive = activePreset === idx; return (
            <button key={p.label} onClick={() => applyPreset(idx)} data-testid={`preset-${p.type.toLowerCase()}`}
              className="flex items-center gap-2.5 px-5 py-3 rounded-xl font-semibold text-sm transition-all min-h-[44px] border"
              style={{ background: isActive ? "rgba(239,68,68,0.12)" : "rgba(255,255,255,0.03)", borderColor: isActive ? "rgba(239,68,68,0.45)" : "rgba(255,255,255,0.1)", color: isActive ? "#fca5a5" : "rgba(255,255,255,0.72)" }}>
              <Icon className="w-4 h-4" />{p.label}
            </button>
          ); })}
          <div className="flex items-center gap-2 px-4 py-3 rounded-xl text-xs border border-[#00AEEF]/15 bg-[#00AEEF]/5 text-white/55">
            <AlertCircle className="w-3.5 h-3.5 text-[#00AEEF]" />Example starting points only
          </div>
        </div>

        {activeStory && <div className="mb-8 problem-reveal"><div className="flex items-start gap-3 px-5 py-4 rounded-2xl border border-[#00AEEF]/20 bg-[#00AEEF]/[0.06]"><AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-[#00AEEF]" /><p className="text-sm text-white/72"><span className="font-semibold text-[#00AEEF]">Illustrative profile: </span>{activeStory} Adjust the sliders below to match your own numbers.</p></div></div>}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="world-panel p-6 sm:p-8 problem-reveal">
            <div className="space-y-7">
              <div>
                <div className="flex justify-between mb-2"><label className="text-sm font-semibold text-white/80">Monthly Sales Revenue</label><span className="text-sm font-bold font-mono text-[#00AEEF]">LKR {sales.toLocaleString()}</span></div>
                <input type="range" min="100000" max="10000000" step="50000" value={sales} onChange={(e) => { setSales(Number(e.target.value)); setActivePreset(null); }} className="w-full" data-testid="input-sales" style={{ accentColor: "#00AEEF" }} aria-label="Monthly sales revenue" />
                <div className="flex justify-between text-xs mt-1 text-white/30"><span>LKR 100K</span><span>LKR 10M</span></div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-white/80">Business Type</label>
                <select value={type} onChange={(e) => setType(e.target.value)} className="w-full rounded-xl px-4 py-3 text-sm font-medium min-h-[48px] bg-white/[0.04] border border-white/10 text-white outline-none" data-testid="select-type">
                  <option value="Restaurant">Restaurant</option><option value="Retail">Retail</option><option value="Pharmacy">Pharmacy</option><option value="Hardware">Hardware</option><option value="Other">Other</option>
                </select>
              </div>
              <div className="space-y-5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/40">Your assumptions</p>
                {ASSUMPTIONS.map((item) => (<div key={item.key}>
                  <div className="flex justify-between mb-1.5"><label className="text-xs font-semibold text-white/72">{item.label}</label><span className="text-xs font-bold tabular-nums" style={{ color: item.color }}>{rates[item.key]}%</span></div>
                  <input type="range" min="0" max="15" step="1" value={rates[item.key]} onChange={(e) => updateRate(item.key, Number(e.target.value))} className="w-full" style={{ accentColor: item.color }} aria-label={`${item.label} assumption percentage`} />
                </div>))}
              </div>
            </div>

            <div className="mt-8 rounded-2xl overflow-hidden border border-red-400/20">
              <div className="px-5 py-3 text-xs font-bold uppercase tracking-widest bg-red-500/[0.08] text-red-300/85 border-b border-red-400/15">Step-by-step calculation</div>
              <div className="p-5 space-y-4 bg-black/20">
                {ASSUMPTIONS.map((item, idx) => { const amount = amounts[item.key]; return (
                  <div key={item.label} className={idx > 0 ? "pt-4 border-t border-white/10" : ""}>
                    <div className="flex justify-between items-start gap-4">
                      <div><span className="text-sm font-semibold" style={{ color: item.color }}>{item.label}</span><p className="text-xs mt-0.5 text-white/38">{item.reason}</p></div>
                      <div className="text-right shrink-0"><span className="text-sm font-bold font-mono" style={{ color: item.color }}>LKR {amount.toLocaleString()}</span><p className="text-xs text-white/32">{rates[item.key]}% of revenue</p></div>
                    </div>
                  </div>
                ); })}
                <div className="pt-4 mt-2 border-t border-white/10">
                  <div className="flex justify-between items-center mb-1"><span className="text-sm font-bold text-white/85">Total Monthly Estimate</span><div ref={totalRef} className="text-xl font-black font-mono text-[#f87171]">LKR {totalLoss.toLocaleString()}</div></div>
                  <p className="text-xs text-red-300/65">That's LKR {annualLoss.toLocaleString()} over a year at these assumptions</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-5 problem-reveal">
            <div className="world-panel world-panel--signal p-6">
              <p className="text-xs font-bold uppercase tracking-widest mb-4 text-[#00AEEF]/85">What to look at first</p>
              <div className="space-y-3">
                {[{ label: "Stock visibility", desc: "Every sale can decrement stock, so discrepancies surface sooner than a manual count." }, { label: "Customer records", desc: "Purchase history stays with the customer, with optional loyalty and WhatsApp add-ons." }, { label: "Billing accuracy", desc: "A keyboard-first billing flow reduces manual entry and duplicate-order mistakes." }].map((item) => (
                  <div key={item.label} className="flex items-start gap-3 p-3 rounded-xl bg-[#00AEEF]/[0.05] border border-[#00AEEF]/10">
                    <ArrowRight className="w-4 h-4 shrink-0 mt-0.5 text-[#00AEEF]" aria-hidden="true" />
                    <div><p className="text-sm font-semibold text-white/88">{item.label}</p><p className="text-xs text-white/45">{item.desc}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="world-panel p-6">
              <p className="text-xs font-bold uppercase tracking-widest mb-2 text-white/35">How to read this estimate</p>
              <p className="text-sm leading-relaxed mb-5 text-white/55">The percentages start as illustrative defaults. They are your assumptions, not industry benchmarks, and changing them changes the result. Nothing here is a promise of savings.</p>
              <a href={whatsappHref(`Hi! I'd like to talk through a rough profit-leak estimate for my ${type.toLowerCase()} business.`)} target="_blank" rel="noopener noreferrer" className="world-btn world-btn--primary">
                Talk through your numbers <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
