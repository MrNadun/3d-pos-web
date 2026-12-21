import { useEffect, useRef, useState } from "react";
import { ensureGsap, gsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { ZyraCharacter } from "@/components/ZyraCharacter";
import { Receipt, Package, Users, MessageCircle, BarChart3, Check, Send } from "lucide-react";

const STEPS = [
  { id: "billing", label: "Billing", icon: Receipt, color: "#00AEEF", zyra: "It starts at the counter. One sale is billed in seconds." },
  { id: "inventory", label: "Inventory", icon: Package, color: "#2563FF", zyra: "The same sale updates stock automatically. No double entry." },
  { id: "crm", label: "Customer CRM", icon: Users, color: "#00AEEF", zyra: "The customer record updates with the purchase history." },
  { id: "whatsapp", label: "WhatsApp", icon: MessageCircle, color: "#25D366", zyra: "The receipt can be sent on WhatsApp, right from the same flow." },
  { id: "analytics", label: "Analytics", icon: BarChart3, color: "#00AEEF", zyra: "And the owner sees the business impact in plain numbers." },
] as const;

export function TransactionStorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  const [salesValue, setSalesValue] = useState(2480);

  useEffect(() => {
    ensureGsap();
    if (reduced) {
      setActive(4);
      setSalesValue(2480);
      return;
    }

    const mm = gsap.matchMedia();

    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const panels = gsap.utils.toArray<HTMLElement>(".story-panel");
        const world = ".story-world";
        const counter = { val: 0 };

        gsap.set(world, { xPercent: 0, yPercent: 0, z: 0, rotateY: 0, rotateX: 0, scale: 1, transformOrigin: "50% 50%" });
        gsap.set(panels, { opacity: 0.18, scale: 0.84, filter: "blur(1.5px)" });
        gsap.set(".story-panel--billing", { opacity: 1, scale: 1, filter: "blur(0px)", z: 40 });
        gsap.set(".story-panel--inventory", { xPercent: 12, yPercent: -4, z: -120 });
        gsap.set(".story-panel--crm", { xPercent: -8, yPercent: 10, z: -180 });
        gsap.set(".story-panel--whatsapp", { xPercent: 8, yPercent: 14, z: -220 });
        gsap.set(".story-panel--analytics", { xPercent: 16, yPercent: -2, z: -260 });
        gsap.set(".story-connector", { opacity: 0, scaleX: 0 });
        gsap.set(".story-stock-fill", { scaleX: 1 });
        gsap.set(".story-stock-fill--sold", { scaleX: 1 });
        gsap.set(".story-bar", { scaleY: 0.15 });
        gsap.set(".story-wa-msg", { opacity: 0, y: 16, scale: 0.96 });
        gsap.set(".story-wa-status", { opacity: 0, y: 8 });
        gsap.set(".story-crm-update", { opacity: 0, y: 10 });
        gsap.set(".story-sale-row", { opacity: 0.35, x: -8 });
        gsap.set(".story-sale-total", { opacity: 0.4, scale: 0.96 });
        gsap.set(".story-billing-confirm", { opacity: 0, y: 10 });
        gsap.set(".story-stage__glow", { xPercent: 0, yPercent: 0, scale: 1 });

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: ".story-pin-wrap",
            start: "top top+=78px",
            end: "+=520%",
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            onUpdate: (self) => {
              const p = self.progress;
              const idx = p < 0.2 ? 0 : p < 0.4 ? 1 : p < 0.6 ? 2 : p < 0.8 ? 3 : 4;
              setActive(idx);
              setSalesValue(Math.round(counter.val));
            },
          },
        });

        // STEP 1 — BILLING (camera close to POS terminal)
        tl.addLabel("billing", 0);
        tl.to(".story-sale-row", { opacity: 1, x: 0, stagger: 0.08, duration: 0.35, ease: "power2.out" }, 0.02);
        tl.to(".story-sale-total", { opacity: 1, scale: 1, duration: 0.25, ease: "power2.out" }, 0.22);
        tl.to(".story-billing-confirm", { opacity: 1, y: 0, duration: 0.2, ease: "power2.out" }, 0.3);
        tl.to(world, { xPercent: 6, yPercent: 2, z: 120, rotateY: -4, rotateX: 2, scale: 1.04, duration: 1 }, 0);
        tl.to(".story-panel--billing", { opacity: 1, scale: 1, filter: "blur(0px)", z: 60, duration: 1 }, 0);
        tl.to(".story-panel--inventory", { opacity: 0.35, scale: 0.86, filter: "blur(1px)", duration: 1 }, 0);
        tl.to(".story-stage__glow", { xPercent: -8, yPercent: 5, scale: 1.05, duration: 1 }, 0);

        // STEP 2 — INVENTORY (camera moves toward inventory environment)
        tl.addLabel("inventory", 1.15);
        tl.to(world, { xPercent: -18, yPercent: -2, z: 60, rotateY: 10, rotateX: 3, scale: 1.06, duration: 1.1 }, 1.05);
        tl.to(".story-panel--billing", { opacity: 0.38, scale: 0.84, xPercent: -10, z: -120, filter: "blur(1px)", duration: 1.0 }, 1.05);
        tl.to(".story-panel--inventory", { opacity: 1, scale: 1.02, xPercent: 0, yPercent: 0, z: 120, filter: "blur(0px)", duration: 1.0 }, 1.05);
        tl.to(".story-connector--a", { opacity: 1, scaleX: 1, duration: 0.5, ease: "power1.out" }, 1.15);
        tl.to(".story-stock-fill--sold", { scaleX: 0.58, duration: 0.8, ease: "power2.out" }, 1.35);
        tl.to(".story-stock-fill--low", { scaleX: 0.32, duration: 0.8, ease: "power2.out" }, 1.42);
        tl.to(".story-inventory-flash", { opacity: 1, duration: 0.18, yoyo: true, repeat: 1 }, 1.35);
        tl.to(".story-stage__glow", { xPercent: 20, yPercent: -5, scale: 1.1, duration: 1.1 }, 1.05);

        // STEP 3 — CUSTOMER CRM (camera travels into customer management)
        tl.addLabel("crm", 2.3);
        tl.to(world, { xPercent: 18, yPercent: -14, z: 80, rotateY: -10, rotateX: 5, scale: 1.08, duration: 1.1 }, 2.2);
        tl.to(".story-panel--inventory", { opacity: 0.35, scale: 0.86, z: -100, filter: "blur(1px)", duration: 1.0 }, 2.2);
        tl.to(".story-panel--crm", { opacity: 1, scale: 1.03, xPercent: 0, yPercent: 0, z: 140, filter: "blur(0px)", duration: 1.0 }, 2.2);
        tl.to(".story-connector--b", { opacity: 1, scaleX: 1, duration: 0.5, ease: "power1.out" }, 2.35);
        tl.to(".story-crm-update", { opacity: 1, y: 0, stagger: 0.12, duration: 0.35, ease: "power2.out" }, 2.5);
        tl.to(".story-stage__glow", { xPercent: -12, yPercent: 18, scale: 0.95, duration: 1.1 }, 2.2);

        // STEP 4 — WHATSAPP (communication interface)
        tl.addLabel("whatsapp", 3.45);
        tl.to(world, { xPercent: -12, yPercent: -16, z: 70, rotateY: 8, rotateX: 4, scale: 1.07, duration: 1.1 }, 3.35);
        tl.to(".story-panel--crm", { opacity: 0.36, scale: 0.86, z: -90, filter: "blur(1px)", duration: 1.0 }, 3.35);
        tl.to(".story-panel--whatsapp", { opacity: 1, scale: 1.04, xPercent: 0, yPercent: 0, z: 150, filter: "blur(0px)", duration: 1.0 }, 3.35);
        tl.to(".story-connector--c", { opacity: 1, scaleX: 1, duration: 0.5, ease: "power1.out" }, 3.5);
        tl.to(".story-wa-msg", { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "power2.out" }, 3.62);
        tl.to(".story-wa-status", { opacity: 1, y: 0, duration: 0.25 }, 3.9);
        tl.to(".story-stage__glow", { xPercent: 16, yPercent: 10, scale: 1.05, duration: 1.1 }, 3.35);

        // STEP 5 — ANALYTICS (business dashboard, pull back to reveal connected system)
        tl.addLabel("analytics", 4.6);
        tl.to(world, { xPercent: -8, yPercent: 4, z: -40, rotateY: 2, rotateX: 6, scale: 0.96, duration: 1.2 }, 4.5);
        tl.to(".story-panel--whatsapp", { opacity: 0.42, scale: 0.88, z: -60, filter: "blur(0.8px)", duration: 1.0 }, 4.5);
        tl.to(".story-panel--analytics", { opacity: 1, scale: 1.03, xPercent: 0, yPercent: 0, z: 120, filter: "blur(0px)", duration: 1.0 }, 4.5);
        tl.to(".story-panel--billing", { opacity: 0.55, scale: 0.86, z: -40, filter: "blur(0.5px)", duration: 1.0 }, 4.5);
        tl.to(".story-panel--inventory", { opacity: 0.55, scale: 0.86, z: -30, filter: "blur(0.5px)", duration: 1.0 }, 4.5);
        tl.to(".story-panel--crm", { opacity: 0.55, scale: 0.86, z: -30, filter: "blur(0.5px)", duration: 1.0 }, 4.5);
        tl.to(".story-connector--d", { opacity: 1, scaleX: 1, duration: 0.5, ease: "power1.out" }, 4.65);
        tl.to(".story-bar", { scaleY: 1, stagger: 0.08, duration: 0.7, ease: "power2.out" }, 4.7);
        tl.to(counter, { val: 2480, duration: 0.8, ease: "power1.out", onUpdate: () => setSalesValue(Math.round(counter.val)) }, 4.72);
        tl.to(".story-analytics-total", { opacity: 1, y: 0, duration: 0.4 }, 4.75);
        tl.to(".story-stage__glow", { xPercent: 0, yPercent: 0, scale: 1.12, duration: 1.2 }, 4.5);

        // gentle settle
        tl.to(world, { z: -20, duration: 0.6, ease: "power1.out" }, 5.7);
      }, sectionRef);

      return () => ctx.revert();
    });

    // Mobile: simplified scrubbed story (no heavy 3D camera travel, but still pinned and sequenced)
    mm.add("(max-width: 899px) and (prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const panels = gsap.utils.toArray<HTMLElement>(".story-panel");
        const counter = { val: 0 };
        gsap.set(panels, { opacity: 0.22, y: 30, scale: 0.96 });
        gsap.set(".story-panel--billing", { opacity: 1, y: 0, scale: 1 });
        gsap.set(".story-sale-row", { opacity: 0.35, x: -8 });
        gsap.set(".story-sale-total", { opacity: 0.4 });
        gsap.set(".story-billing-confirm", { opacity: 0, y: 10 });
        gsap.set(".story-stock-fill--sold", { scaleX: 1 });
        gsap.set(".story-stock-fill--low", { scaleX: 1 });
        gsap.set(".story-crm-update", { opacity: 0, y: 10 });
        gsap.set(".story-wa-msg", { opacity: 0, y: 16 });
        gsap.set(".story-wa-status", { opacity: 0 });
        gsap.set(".story-bar", { scaleY: 0.15 });
        gsap.set(".story-analytics-total", { opacity: 0, y: 10 });

        const tl = gsap.timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: {
            trigger: ".story-pin-wrap",
            start: "top top+=72px",
            end: "+=320%",
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            onUpdate: (self) => {
              const p = self.progress;
              const idx = p < 0.2 ? 0 : p < 0.4 ? 1 : p < 0.6 ? 2 : p < 0.8 ? 3 : 4;
              setActive(idx);
              setSalesValue(Math.round(counter.val));
            },
          },
        });

        tl.to(".story-sale-row", { opacity: 1, x: 0, stagger: 0.08, duration: 0.25 }, 0.02);
        tl.to(".story-sale-total", { opacity: 1, duration: 0.2 }, 0.2);
        tl.to(".story-billing-confirm", { opacity: 1, y: 0, duration: 0.2 }, 0.28);

        tl.to(".story-panel--billing", { opacity: 0.25, y: -20, scale: 0.96, duration: 0.35 }, 1.0);
        tl.to(".story-panel--inventory", { opacity: 1, y: 0, scale: 1, duration: 0.35 }, 1.0);
        tl.to(".story-stock-fill--sold", { scaleX: 0.58, duration: 0.45 }, 1.2);
        tl.to(".story-stock-fill--low", { scaleX: 0.32, duration: 0.45 }, 1.25);

        tl.to(".story-panel--inventory", { opacity: 0.25, y: -20, scale: 0.96, duration: 0.35 }, 2.1);
        tl.to(".story-panel--crm", { opacity: 1, y: 0, scale: 1, duration: 0.35 }, 2.1);
        tl.to(".story-crm-update", { opacity: 1, y: 0, stagger: 0.1, duration: 0.25 }, 2.3);

        tl.to(".story-panel--crm", { opacity: 0.25, y: -20, scale: 0.96, duration: 0.35 }, 3.2);
        tl.to(".story-panel--whatsapp", { opacity: 1, y: 0, scale: 1, duration: 0.35 }, 3.2);
        tl.to(".story-wa-msg", { opacity: 1, y: 0, duration: 0.3 }, 3.4);
        tl.to(".story-wa-status", { opacity: 1, duration: 0.2 }, 3.55);

        tl.to(".story-panel--whatsapp", { opacity: 0.25, y: -20, scale: 0.96, duration: 0.35 }, 4.2);
        tl.to(".story-panel--analytics", { opacity: 1, y: 0, scale: 1, duration: 0.35 }, 4.2);
        tl.to(".story-bar", { scaleY: 1, stagger: 0.08, duration: 0.5 }, 4.35);
        tl.to(counter, { val: 2480, duration: 0.6, ease: "power1.out", onUpdate: () => setSalesValue(Math.round(counter.val)) }, 4.4);
        tl.to(".story-analytics-total", { opacity: 1, y: 0, duration: 0.25 }, 4.45);
      }, sectionRef);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [reduced]);

  return (
    <section ref={sectionRef} id="story" className="world-section" aria-labelledby="story-heading">
      <div className="world-container">
        <div className="max-w-3xl mb-8 md:mb-10">
          <p className="world-eyebrow">Signature experience</p>
          <h2 id="story-heading" className="world-h2">
            One sale. <span className="world-accent">The whole business moves.</span>
          </h2>
          <p className="world-lead mt-5">
            Scroll through one connected transaction. Billing, inventory, customer records, WhatsApp and analytics react to the same sale.
          </p>
        </div>

        <div className="story-pin-wrap">
          <div className="story-stage">
            <div className="story-stage__bg" aria-hidden="true">
              <div className="story-stage__grid" />
              <div className="story-stage__glow" />
              <div className="story-stage__glow story-stage__glow--b" />
            </div>

            <div className="story-stage__hud">
              <div>
                <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-white/45">Live transaction chain</p>
                <p className="text-sm text-white/70 mt-1">Scroll to move the camera through the system.</p>
              </div>
              <div className="story-progress" aria-label="Story progress">
                {STEPS.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <div key={s.id} className={`story-progress__dot ${active === i ? "is-active" : ""}`}>
                      <span className="story-progress__num">0{i + 1}</span>
                      <Icon className="w-3.5 h-3.5" style={{ color: active === i ? s.color : "rgba(255,255,255,0.55)" }} />
                      <span>{s.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="story-camera">
              <div className="story-world">
                <div className="story-connector story-connector--a" />
                <div className="story-connector story-connector--b" />
                <div className="story-connector story-connector--c" />
                <div className="story-connector story-connector--d" />

                {/* STEP 1: BILLING */}
                <article className="story-panel story-panel--billing" aria-label="Billing panel">
                  <div className="story-panel__head">
                    <div>
                      <p className="story-panel__kicker">Step 1 / Billing</p>
                      <h3 className="story-panel__title">POS transaction</h3>
                    </div>
                    <div className="story-panel__meta">Order #4821</div>
                  </div>
                  <div className="space-y-1">
                    {[
                      ["Kottu Roast", "2 × 850", "1,700"],
                      ["Lime Juice (L)", "1 × 450", "450"],
                      ["Chicken Submarine", "1 × 330", "330"],
                    ].map(([name, qty, total]) => (
                      <div key={name} className="story-bill-row story-sale-row">
                        <div>
                          <p className="text-sm font-semibold text-white">{name}</p>
                          <p className="text-[11px] text-white/42">{qty}</p>
                        </div>
                        <span className="text-sm font-bold text-white tabular-nums">LKR {total}</span>
                      </div>
                    ))}
                  </div>
                  <div className="story-sale-total mt-5 pt-4 border-t border-white/10 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[11px] tracking-[0.16em] uppercase text-white/45">Total paid</p>
                      <p className="text-3xl font-extrabold text-white tabular-nums">LKR 2,480</p>
                    </div>
                    <div className="story-billing-confirm rounded-xl px-4 py-2 bg-[#00AEEF]/12 border border-[#00AEEF]/28 text-[#00AEEF] text-sm font-bold inline-flex items-center gap-2">
                      <Check className="w-4 h-4" /> Confirmed
                    </div>
                  </div>
                </article>

                {/* STEP 2: INVENTORY */}
                <article className="story-panel story-panel--inventory" aria-label="Inventory panel">
                  <div className="story-panel__head">
                    <div>
                      <p className="story-panel__kicker" style={{ color: "#6ea0ff" }}>Step 2 / Inventory</p>
                      <h3 className="story-panel__title">Stock updates</h3>
                    </div>
                    <span className="story-inventory-flash text-[11px] font-bold text-[#2563FF] opacity-0">LIVE</span>
                  </div>
                  <div className="story-stock-row">
                    <div className="story-stock-meta"><span>Kottu Roast portions</span><span className="tabular-nums text-white">-2</span></div>
                    <div className="story-stock-track"><div className="story-stock-fill story-stock-fill--sold" style={{ width: "82%" }} /></div>
                  </div>
                  <div className="story-stock-row">
                    <div className="story-stock-meta"><span>Chicken Submarine</span><span className="tabular-nums text-[#fbbf24]">Low</span></div>
                    <div className="story-stock-track"><div className="story-stock-fill story-stock-fill--low" style={{ width: "58%", background: "linear-gradient(90deg,#f59e0b,#fbbf24)" }} /></div>
                  </div>
                  <div className="story-stock-row">
                    <div className="story-stock-meta"><span>Lime Juice (L)</span><span className="tabular-nums text-white">-1</span></div>
                    <div className="story-stock-track"><div className="story-stock-fill" style={{ width: "74%" }} /></div>
                  </div>
                  <p className="text-[11px] text-white/42 mt-4">Stock moved with the same sale.</p>
                </article>

                {/* STEP 3: CUSTOMER CRM */}
                <article className="story-panel story-panel--crm" aria-label="Customer CRM panel">
                  <div className="story-panel__head">
                    <div>
                      <p className="story-panel__kicker">Step 3 / Customer CRM</p>
                      <h3 className="story-panel__title">Customer record</h3>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-[#00AEEF]/15 border border-[#00AEEF]/30 flex items-center justify-center text-[#00AEEF] font-bold">N</div>
                    <div>
                      <p className="text-sm font-semibold text-white">Customer profile</p>
                      <p className="text-[11px] text-white/45">Sample customer record</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="story-crm-stat story-crm-update">
                      <p className="text-[10px] uppercase tracking-[0.14em] text-white/40">Last purchase</p>
                      <p className="text-sm font-bold text-white mt-1 tabular-nums">LKR 2,480</p>
                    </div>
                    <div className="story-crm-stat story-crm-update">
                      <p className="text-[10px] uppercase tracking-[0.14em] text-white/40">Record</p>
                      <p className="text-sm font-bold text-white mt-1">Updated</p>
                    </div>
                    <div className="story-crm-stat story-crm-update col-span-2">
                      <p className="text-[10px] uppercase tracking-[0.14em] text-white/40">Status</p>
                      <p className="text-sm font-bold text-[#00AEEF] mt-1">Purchase history updated</p>
                    </div>
                  </div>
                </article>

                {/* STEP 4: WHATSAPP */}
                <article className="story-panel story-panel--whatsapp" aria-label="WhatsApp panel">
                  <div className="story-panel__head">
                    <div>
                      <p className="story-panel__kicker" style={{ color: "#25D366" }}>Step 4 / WhatsApp</p>
                      <h3 className="story-panel__title">Receipt delivered</h3>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-[#25D366]/15 border border-[#25D366]/30 flex items-center justify-center"><MessageCircle className="w-4 h-4 text-[#25D366]" /></div>
                  </div>
                  <div className="story-wa-msg">
                    <p className="font-semibold text-white mb-1">ZyphraPOS Receipt</p>
                    <p>Order #4821</p>
                    <p>Total: LKR 2,480</p>
                    <p className="mt-2 text-white/65">Thank you for your purchase, Nimal.</p>
                  </div>
                  <div className="story-wa-status">
                    <Send className="w-3.5 h-3.5" /> Sent to WhatsApp
                  </div>
                </article>

                {/* STEP 5: ANALYTICS */}
                <article className="story-panel story-panel--analytics" aria-label="Analytics panel">
                  <div className="story-panel__head">
                    <div>
                      <p className="story-panel__kicker">Step 5 / Analytics</p>
                      <h3 className="story-panel__title">Business insight</h3>
                    </div>
                    <div className="story-analytics-total text-right" style={{ opacity: reduced ? 1 : 0, transform: reduced ? "none" : "translateY(10px)" }}>
                      <p className="text-[10px] uppercase tracking-[0.14em] text-white/40">Today&apos;s sales</p>
                      <p className="text-lg font-extrabold text-[#00AEEF] tabular-nums">+ LKR {salesValue.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="story-analytics-bars" aria-hidden="true">
                    {[28, 42, 36, 58, 46, 72, 84].map((h, i) => (
                      <div className="story-bar-wrap" key={i}>
                        <div className="story-bar" style={{ height: `${h}%` }} />
                        <span className="story-bar-label">{["M", "T", "W", "T", "F", "S", "S"][i]}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-4 text-sm border-t border-white/8 pt-4">
                    <span className="text-white/55">Same transaction. Real-time view.</span>
                    <span className="text-[#00AEEF] font-semibold">Updated</span>
                  </div>
                </article>
              </div>

              <div className="story-zyra">
                <ZyraCharacter
                  pose={active === 4 ? "celebrate" : active === 0 ? "point" : "thinking"}
                  speech={STEPS[active].zyra}
                  size={92}
                />
              </div>
            </div>
          </div>
        </div>

        <p className="story-caption">Illustrative flow showing how ZyphraPOS connects billing, inventory, customer records, WhatsApp and analytics. Actual setup depends on your plan and enabled add-ons.</p>
      </div>
    </section>
  );
}
