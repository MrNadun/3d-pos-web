import { useEffect, useRef, useState } from "react";
import { ensureGsap, gsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { ZyraCharacter } from "@/components/ZyraCharacter";
import { Receipt, Package, MessageCircle, BarChart3 } from "lucide-react";

const BEATS = [
  { id: "bill", label: "Billing", icon: Receipt, color: "#00AEEF", zyra: "It starts with one sale. A bill is rung up at the counter.", detail: "Items scanned. Total calculated. Payment confirmed in seconds." },
  { id: "stock", label: "Inventory", icon: Package, color: "#2563FF", zyra: "The stock count moves with it, no manual update needed.", detail: "Sold items decrement automatically. Low-stock risk becomes visible early." },
  { id: "whatsapp", label: "Customer + WhatsApp", icon: MessageCircle, color: "#25D366", zyra: "The customer gets the receipt, and the record stays connected.", detail: "Receipt can be shared on WhatsApp. Customer history stays in one place." },
  { id: "insight", label: "Analytics", icon: BarChart3, color: "#00AEEF", zyra: "And you see what it means for the business, in plain language.", detail: "Sales, margin and trends update from the same transaction." },
] as const;

export function TransactionStorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    ensureGsap();
    if (reduced) { setActive(3); return; }
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const steps = gsap.utils.toArray<HTMLElement>(".story-node");
        const panels = gsap.utils.toArray<HTMLElement>(".story-panel");
        gsap.set(panels, { opacity: 0.35, y: 18, scale: 0.98 });
        gsap.set(steps, { opacity: 0.45 });
        gsap.set(panels[0], { opacity: 1, y: 0, scale: 1 });
        gsap.set(steps[0], { opacity: 1 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinRef.current,
            start: "top top+=90px",
            end: "+=140%",
            pin: true,
            scrub: 0.8,
            onUpdate: (self) => {
              const idx = Math.min(BEATS.length - 1, Math.floor(self.progress * BEATS.length));
              setActive(idx);
            },
          },
        });

        panels.forEach((panel, i) => {
          const step = steps[i];
          const pos = i * 1;
          tl.to(panel, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "power2.out" }, pos);
          tl.to(step, { opacity: 1, duration: 0.4 }, pos);
          tl.to(`.story-line-${i}`, { scaleX: 1, opacity: 1, duration: 0.5, ease: "none" }, pos + 0.1);
          if (i > 0) {
            tl.to(panels[i - 1], { opacity: 0.55, scale: 0.985, duration: 0.4 }, pos);
            tl.to(steps[i - 1], { opacity: 0.55, duration: 0.3 }, pos);
          }
        });
      }, sectionRef);
      return () => ctx.revert();
    });

    mm.add("(max-width: 899px), (prefers-reduced-motion: reduce)", () => {
      setActive(3);
    });

    return () => mm.revert();
  }, [reduced]);

  return (
    <section ref={sectionRef} id="story" className="world-section" aria-labelledby="story-heading">
      <div className="world-container">
        <div className="max-w-3xl mb-10 md:mb-14">
          <p className="world-eyebrow">The signature flow</p>
          <h2 id="story-heading" className="world-h2">
            One sale. <span className="world-accent">Everything moves.</span>
          </h2>
          <p className="world-lead mt-5">
            This is the difference: a single transaction doesn&apos;t end at the receipt. It updates stock,
            customer records, WhatsApp communication and business insight from the same moment.
          </p>
        </div>

        <div ref={pinRef} className="grid lg:grid-cols-[0.95fr_1.05fr] gap-8 lg:gap-10 items-start">
          <div className="space-y-5">
            <div className="world-panel world-panel--signal p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4 mb-5">
                <div>
                  <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-white/45">Live transaction</p>
                  <p className="text-lg font-bold text-white mt-1">Counter sale #4821</p>
                </div>
                <span className="world-chip world-chip--live"><span className="w-1.5 h-1.5 rounded-full bg-[#00AEEF] animate-pulse" />Processing</span>
              </div>
              <div className="space-y-3">
                {[
                  ["Chicken Kottu", "LKR 1,700"],
                  ["Lime Juice", "LKR 450"],
                  ["Chicken Sub", "LKR 330"],
                ].map(([name, price]) => (
                  <div key={name} className="flex items-center justify-between gap-4 py-2 border-b border-white/8">
                    <span className="text-sm text-white/78">{name}</span>
                    <span className="text-sm font-semibold text-white tabular-nums">{price}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-end justify-between mt-5 pt-2">
                <div>
                  <p className="text-[11px] tracking-[0.14em] uppercase text-white/45">Total</p>
                  <p className="text-3xl font-extrabold text-white tabular-nums">LKR 2,480</p>
                </div>
                <div className="text-right text-xs text-white/45">
                  <p>4 items</p>
                  <p className="tabular-nums">12:32 PM</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3">
              {BEATS.map((b, i) => {
                const Icon = b.icon;
                const on = active >= i;
                return (
                  <div key={b.id} className={`story-node rounded-2xl border p-4 transition-colors ${on ? "border-[#00AEEF]/35 bg-[#00AEEF]/[0.07]" : "border-white/10 bg-white/[0.02]"}`}>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${b.color}18`, border: `1px solid ${b.color}40` }}>
                        <Icon className="w-4 h-4" style={{ color: b.color }} />
                      </div>
                      <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-white/40">0{i + 1}</span>
                    </div>
                    <p className="text-sm font-semibold text-white">{b.label}</p>
                    <div className={`story-line-${i} mt-3 h-px bg-gradient-to-r from-[#00AEEF] to-transparent origin-left`} style={{ transform: reduced ? "scaleX(1)" : "scaleX(0)", opacity: reduced ? 0.7 : 0.2 }} />
                  </div>
                );
              })}
            </div>

            <ZyraCharacter
              className="mt-2"
              pose={active === 3 ? "celebrate" : active === 0 ? "point" : "thinking"}
              speech={BEATS[Math.min(active, BEATS.length - 1)].zyra}
              size={100}
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {BEATS.map((b, i) => {
              const Icon = b.icon;
              return (
                <article key={b.id} className="story-panel world-panel p-5 min-h-[180px]" style={{ opacity: reduced ? 1 : undefined }}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${b.color}18`, border: `1px solid ${b.color}35` }}>
                      <Icon className="w-5 h-5" style={{ color: b.color }} />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold tracking-[0.14em] uppercase" style={{ color: b.color }}>{b.label}</p>
                      <p className="text-sm font-semibold text-white">Updated by the same sale</p>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-white/62 mb-4">{b.detail}</p>
                  <div className="rounded-xl bg-black/25 border border-white/8 p-3">
                    {i === 0 && <div className="flex justify-between text-sm"><span className="text-white/60">Status</span><span className="text-[#00AEEF] font-semibold">Payment confirmed</span></div>}
                    {i === 1 && <div className="space-y-2"><div className="flex justify-between text-sm"><span className="text-white/60">Chicken Kottu stock</span><span className="text-white font-semibold tabular-nums">-2</span></div><div className="h-1.5 bg-white/10 rounded-full overflow-hidden"><div className="h-full w-[68%] bg-[#2563FF] rounded-full" /></div></div>}
                    {i === 2 && <div className="flex justify-between text-sm gap-3"><span className="text-white/60">WhatsApp receipt</span><span className="text-[#25D366] font-semibold">Ready to send</span></div>}
                    {i === 3 && <div className="flex justify-between text-sm"><span className="text-white/60">Today&apos;s sales</span><span className="text-[#00AEEF] font-semibold tabular-nums">+ LKR 2,480</span></div>}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
        <p className="mt-6 text-[11px] text-white/35 max-w-3xl">Illustrative flow showing how ZyphraPOS connects billing, inventory, customer communication and reporting. Actual setup depends on your plan and enabled add-ons.</p>
      </div>
    </section>
  );
}
