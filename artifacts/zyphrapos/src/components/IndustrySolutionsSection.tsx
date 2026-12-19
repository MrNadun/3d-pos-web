import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Boxes, Cpu, Pill, ShoppingBag, ShoppingCart, UtensilsCrossed } from "lucide-react";
import { whatsappHref } from "@/lib/site-config";
import { ZyraCharacter } from "@/components/ZyraCharacter";

const SOLUTIONS = [
  { id: "retail", icon: ShoppingBag, label: "Retail & fashion", headline: "Keep the queue moving and the stock count honest.", body: "Bill by barcode or item search, then let the sale update stock on the same record.", points: ["Fast counter billing", "Stock visibility", "Customer purchase history"] },
  { id: "restaurant", icon: UtensilsCrossed, label: "Restaurants & cafés", headline: "Speed at the counter, clarity at closing.", body: "A keyboard-first billing flow for peak hours, with sales and stock records that stay together.", points: ["Quick item billing", "Inventory tracking", "Daily reports"] },
  { id: "grocery", icon: ShoppingCart, label: "Grocery & supermarkets", headline: "More lines, more users, one source of truth.", body: "Handle high-volume baskets and give the team the access they need without separate systems.", points: ["Barcode billing", "Multi-user access", "Supplier records"] },
  { id: "pharmacy", icon: Pill, label: "Pharmacies", headline: "A clear record behind every counter sale.", body: "Keep the item catalogue, stock and customer purchase history in one place for day-to-day operations.", points: ["Item catalogue", "Stock tracking", "Customer records"] },
  { id: "electronics", icon: Cpu, label: "Electronics & hardware", headline: "Large catalogues, quick lookups.", body: "Search products fast, record the sale and keep stock and supplier details connected.", points: ["Catalogue search", "Stock control", "Supplier management"] },
  { id: "wholesale", icon: Boxes, label: "Wholesale & distribution", headline: "Credit, customers and stock in one flow.", body: "Track customer balances and purchase history, with optional WhatsApp reminders for follow-up.", points: ["Customer accounts", "Credit reminders add-on", "Branch reporting"] },
];

export function IndustrySolutionsSection() {
  const [active, setActive] = useState(0);
  const s = SOLUTIONS[active];
  const Icon = s.icon;
  return (
    <section id="solutions" className="world-section scroll-mt-24">
      <div className="world-container">
        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-10 items-start">
          <div>
            <p className="world-eyebrow"><Boxes className="w-3.5 h-3.5" />Industry solutions</p>
            <h2 className="world-h2">Built for the way <span className="world-accent">you sell.</span></h2>
            <p className="world-lead mt-5">Start with the workflows your counter needs. Add WhatsApp automation, loyalty or AI capabilities as your business grows.</p>
            <div className="mt-8 space-y-2" role="tablist" aria-label="Industry solutions">
              {SOLUTIONS.map((item, i) => {
                const I = item.icon;
                const on = i === active;
                return (
                  <button key={item.id} role="tab" aria-selected={on} onClick={() => setActive(i)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-left transition-all ${on ? "bg-[#00AEEF]/10 border-[#00AEEF]/30 text-white" : "bg-white/[0.02] border-white/8 text-white/68 hover:border-white/18"}`}>
                    <I className="w-4 h-4" style={{ color: on ? "#00AEEF" : "rgba(255,255,255,0.55)" }} />
                    <span className="text-sm font-semibold">{item.label}</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-8 hidden md:block">
              <ZyraCharacter speech="Pick your business type. The system adapts to your counter." pose="point" size={90} />
            </div>
          </div>

          <div className="world-panel world-panel--signal p-6 sm:p-8 min-h-[420px]">
            <AnimatePresence mode="wait">
              <motion.div key={s.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-[#00AEEF]/12 border border-[#00AEEF]/25 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-[#00AEEF]" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#00AEEF]">{s.label}</p>
                    <h3 className="text-2xl font-bold text-white mt-1 tracking-[-0.02em]">{s.headline}</h3>
                  </div>
                </div>
                <p className="text-base leading-relaxed text-white/62 max-w-[46ch] mb-8">{s.body}</p>
                <div className="grid sm:grid-cols-3 gap-3 mb-8">
                  {s.points.map((p) => (
                    <div key={p} className="rounded-xl bg-white/[0.03] border border-white/8 p-4">
                      <span className="block w-1.5 h-1.5 rounded-full bg-[#00AEEF] mb-3" />
                      <p className="text-sm font-medium text-white/80 leading-relaxed">{p}</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-2xl bg-black/20 border border-white/8 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-white">Need the right setup for this business?</p>
                    <p className="text-xs text-white/45 mt-1">Confirm your exact requirements during a free demo.</p>
                  </div>
                  <a href={whatsappHref(`Hi! I'd like help choosing the right ZyphraPOS setup for my ${s.label.toLowerCase()} business.`)} target="_blank" rel="noopener noreferrer" className="world-btn world-btn--ghost !min-h-[44px] !py-3 !px-5 !text-sm">
                    Ask on WhatsApp
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <p className="mt-6 text-[11px] text-white/32 max-w-2xl">Capabilities shown are part of the platform; WhatsApp automation, loyalty and other add-ons are priced separately. Confirm your exact requirements during the demo.</p>
      </div>
    </section>
  );
}
