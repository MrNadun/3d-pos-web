import React, { useEffect, useRef } from "react";
import { ensureGsap, gsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { Zap, Package, Users, MessageCircle, GitBranch, BarChart3, UsersRound, Truck, FileText, BrainCircuit, RotateCcw, Heart, FileOutput, CloudUpload, Smartphone } from "lucide-react";

const CORE = [
  { icon: Zap, title: "Fast billing", desc: "Process sales quickly with a keyboard-first flow built for busy counters.", points: ["Quick item search", "Clear totals", "Smooth checkout"] },
  { icon: Package, title: "Inventory that follows every sale", desc: "Stock moves with billing so you see what is available before it becomes a problem.", points: ["Automatic stock movement", "Low-stock visibility", "Supplier records"] },
  { icon: MessageCircle, title: "Customers & WhatsApp", desc: "Keep customer history and communication connected to the same business record.", points: ["Customer profiles", "Receipts & reminders", "Optional add-ons"] },
  { icon: BrainCircuit, title: "AI business insight", desc: "Turn POS data into plain-language answers you can act on.", points: ["Sales patterns", "Product performance", "Decision support"] },
];

const MORE = [
  { icon: GitBranch, title: "Multi-branch" }, { icon: BarChart3, title: "Real-time analytics" }, { icon: UsersRound, title: "Employee management" },
  { icon: Truck, title: "Supplier management" }, { icon: FileText, title: "Financial reporting" }, { icon: RotateCcw, title: "Customer recovery" },
  { icon: Heart, title: "Loyalty engine" }, { icon: FileOutput, title: "Digital invoicing" }, { icon: CloudUpload, title: "Cloud access" },
  { icon: Smartphone, title: "Mobile dashboard" }, { icon: Users, title: "Customer CRM" },
];

export function FeaturesSection() {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    ensureGsap();
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".feat-reveal", { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 75%" } });
    }, ref);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section ref={ref} id="features" className="world-section scroll-mt-24">
      <div className="world-container">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 items-end mb-12">
          <div>
            <p className="world-eyebrow feat-reveal">The system inside ZyphraPOS</p>
            <h2 className="world-h2 feat-reveal">Everything your business needs. <span className="world-accent">Connected.</span></h2>
          </div>
          <p className="world-lead feat-reveal lg:justify-self-end">Not a bundle of separate tools. Billing, stock, customers, WhatsApp and insight work from the same transaction flow.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {CORE.map((f) => {
            const Icon = f.icon;
            return (
              <article key={f.title} className="feat-reveal world-panel p-6 sm:p-7 group hover:border-[#00AEEF]/28 transition-colors">
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#00AEEF]/10 border border-[#00AEEF]/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#00AEEF]" />
                  </div>
                  <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-white/28">Core module</span>
                </div>
                <h3 className="text-2xl font-bold tracking-[-0.02em] text-white mb-3">{f.title}</h3>
                <p className="text-sm leading-relaxed text-white/60 mb-5 max-w-[34ch]">{f.desc}</p>
                <ul className="space-y-2.5">
                  {f.points.map((p) => <li key={p} className="flex items-center gap-2.5 text-sm text-white/72"><span className="w-1.5 h-1.5 rounded-full bg-[#00AEEF]" />{p}</li>)}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="feat-reveal mt-8 world-panel p-6 sm:p-7">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-sm font-bold text-white">Also built in</p>
              <p className="text-sm text-white/48 mt-1">More capabilities available across plans and add-ons.</p>
            </div>
            <a href="#pricing" className="text-sm font-semibold text-[#00AEEF] hover:text-white transition-colors">See plans & add-ons →</a>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {MORE.map((m) => { const Icon = m.icon; return (
              <div key={m.title} className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3">
                <Icon className="w-4 h-4 text-[#00AEEF] shrink-0" />
                <span className="text-sm text-white/72">{m.title}</span>
              </div>
            ); })}
          </div>
        </div>
      </div>
    </section>
  );
}

