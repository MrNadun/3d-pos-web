import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Bot, Megaphone, QrCode, Star, Check, ArrowRight, MessageCircle } from "lucide-react";

const FEATURES = [
  { id: "loyalty", icon: Star, title: "Loyalty points at the till", claim: "Every purchase earns a reason to come back.", detail: "Points are written to the customer record as the bill is raised, so there is no second system to reconcile and no card to lose.", points: ["Points recorded at billing", "Customer balance stays visible", "Rewards can be nudged by WhatsApp"] },
  { id: "offers", icon: Megaphone, title: "Offers that land on WhatsApp", claim: "Send it to the people who will actually use it.", detail: "Audiences are built from purchase history, not a typed-once list. Offers arrive where customers already are.", points: ["Based on purchase history", "WhatsApp delivery", "Reply stays on the same record"] },
  { id: "agent", icon: Bot, title: "Optional WhatsApp sales agent", claim: "Let customers ask questions outside opening hours.", detail: "When enabled, the agent can reply with stock, prices and availability and book the order against the customer record.", points: ["Answers from live business data", "Can capture orders", "Available as an add-on"] },
  { id: "qr", icon: QrCode, title: "A QR code on every invoice", claim: "The receipt keeps working after they leave.", detail: "A code printed on the bill and sent with it opens the full detail, so customers can check it themselves.", points: ["Line items and payment", "Points earned", "Easy self-service details"] },
];

export function WhatsAppSection() {
  const [active, setActive] = useState(0);
  const f = FEATURES[active];
  const Icon = f.icon;
  return (
    <section id="whatsapp" className="world-section scroll-mt-24">
      <div className="world-container">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-10 items-start">
          <div>
            <p className="world-eyebrow"><MessageCircle className="w-3.5 h-3.5" />WhatsApp automation</p>
            <h2 className="world-h2">Your POS, connected to <span className="world-accent">WhatsApp.</span></h2>
            <p className="world-lead mt-5">Turn every customer into a repeat customer. Receipts, points, offers and an optional sales agent run from the same customer record as the till.</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {["Purchase", "Customer profile", "Points accrue", "WhatsApp touch", "Return visit"].map((step, i, arr) => (
                <div key={step} className="flex items-center gap-2">
                  <span className={`px-3 py-2 rounded-lg text-xs font-semibold border ${i === arr.length - 1 ? "bg-[#00AEEF]/10 border-[#00AEEF]/30 text-[#00AEEF]" : "bg-white/[0.03] border-white/10 text-white/68"}`}>{step}</span>
                  {i < arr.length - 1 && <ArrowRight className="w-3.5 h-3.5 text-white/25" />}
                </div>
              ))}
            </div>
            <div className="mt-8 space-y-2" role="tablist" aria-label="WhatsApp features">
              {FEATURES.map((item, i) => {
                const I = item.icon; const on = i === active;
                return (
                  <button key={item.id} role="tab" aria-selected={on} onClick={() => setActive(i)} className={`w-full flex items-start gap-3 p-4 rounded-xl border text-left transition-all ${on ? "bg-[#00AEEF]/[0.08] border-[#00AEEF]/28" : "bg-white/[0.02] border-white/8 hover:border-white/16"}`}>
                    <span className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: on ? "rgba(0,174,239,0.16)" : "rgba(255,255,255,0.04)", border: `1px solid ${on ? "rgba(0,174,239,0.3)" : "rgba(255,255,255,0.08)"}` }}><I className="w-4 h-4" style={{ color: on ? "#00AEEF" : "rgba(255,255,255,0.6)" }} /></span>
                    <span>
                      <span className={`block text-sm font-bold ${on ? "text-[#00AEEF]" : "text-white/86"}`}>{item.title}</span>
                      <span className="block text-xs text-white/48 mt-1">{item.claim}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="world-panel world-panel--signal p-6 sm:p-8 min-h-[440px]">
            <AnimatePresence mode="wait">
              <motion.div key={f.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.28 }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#25D366]/12 border border-[#25D366]/25 flex items-center justify-center"><Icon className="w-5 h-5 text-[#25D366]" /></div>
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#25D366]">WhatsApp workflow</p>
                    <h3 className="text-2xl font-bold text-white mt-1">{f.title}</h3>
                  </div>
                </div>
                <p className="text-base leading-relaxed text-white/62 mb-6">{f.detail}</p>
                <div className="space-y-3 mb-8">
                  {f.points.map((p) => <div key={p} className="flex items-start gap-3 rounded-xl bg-white/[0.03] border border-white/8 px-4 py-3"><Check className="w-4 h-4 text-[#25D366] mt-0.5 shrink-0" /><span className="text-sm text-white/75">{p}</span></div>)}
                </div>
                <div className="rounded-2xl border border-[#25D366]/20 bg-[#25D366]/[0.06] p-5">
                  <p className="text-sm font-semibold text-white mb-1">Connected to the same POS record</p>
                  <p className="text-sm text-white/55 leading-relaxed">The sale, customer, message and follow-up stay linked, so your team doesn't juggle separate systems.</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <p className="mt-6 text-[11px] text-white/32 max-w-3xl">Loyalty Points, Bulk Message Sender and the WhatsApp Sales Agent are available as add-ons. Confirm channels and volumes during setup.</p>
      </div>
    </section>
  );
}
