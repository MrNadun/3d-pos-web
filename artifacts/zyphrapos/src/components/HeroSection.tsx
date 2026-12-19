import { useEffect, useRef } from "react";
import { ArrowRight, Check, PackageCheck, Send } from "lucide-react";
import { ensureGsap, gsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { ZyraCharacter } from "@/components/ZyraCharacter";

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    ensureGsap();
    if (reduced) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(".hero-k", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1 });
      tl.fromTo(".hero-stage", { y: 36, opacity: 0, scale: 0.985 }, { y: 0, opacity: 1, scale: 1, duration: 0.9, ease: "power2.out" }, "-=0.45");
      tl.fromTo(".hero-float", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.12 }, "-=0.5");

      gsap.to(".hero-parallax", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: 0.8 },
      });
    }, ref);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section ref={ref} id="hero" className="world-section pt-28 md:pt-36 pb-10 md:pb-16 min-h-[92svh] flex items-center">
      <div className="world-container">
        <div className="grid lg:grid-cols-[1.02fr_0.98fr] gap-10 lg:gap-14 items-center">
          <div className="relative z-10">
            <p className="hero-k world-eyebrow">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#00AEEF]" />
              Built for Sri Lankan retail, restaurants and growing businesses
            </p>
            <h1 className="hero-k world-h1 mt-2">
              Stop losing sales, stock and profits
              <span className="block world-accent">every day.</span>
            </h1>
            <p className="hero-k world-lead mt-6 max-w-[38rem]">
              Billing, inventory, CRM, WhatsApp automation and AI insights for Sri Lankan businesses, in one platform.
            </p>
            <div className="hero-k flex flex-col sm:flex-row gap-4 mt-8">
              <a href="#demo" className="world-btn world-btn--primary" data-testid="btn-hero-demo">
                Book Free Demo <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#problem" className="world-btn world-btn--ghost" data-testid="btn-calc-savings">
                Calculate My Savings
              </a>
            </div>
            <div className="hero-k mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/55">
              {["Fast counter billing", "Stock updates from every sale", "WhatsApp-ready workflows"].map((t) => (
                <span key={t} className="inline-flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#00AEEF]" /> {t}
                </span>
              ))}
            </div>
            <div className="hero-float mt-10 hidden md:block">
              <ZyraCharacter speech="One sale can update your whole business. Let me show you." pose="point" size={96} />
            </div>
          </div>

          <div className="hero-stage hero-parallax relative" aria-label="ZyphraPOS billing preview showing a sale, stock update and WhatsApp receipt flow" role="img">
            <div className="absolute -inset-8 rounded-[40px] bg-[radial-gradient(circle_at_50%_35%,rgba(0,174,239,0.22),transparent_62%)] pointer-events-none" />
            <div className="relative mx-auto max-w-[560px] [perspective:1400px]">
              <div className="world-panel world-panel--signal p-4 sm:p-6 [transform:rotateY(-8deg)_rotateX(4deg)] sm:[transform:rotateY(-10deg)_rotateX(5deg)]">
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4 mb-4">
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-white/45">Counter 1 · New sale</p>
                    <p className="text-white font-bold text-lg mt-1">Kottu Corner, Colombo 04</p>
                  </div>
                  <span className="world-chip world-chip--live"><span className="w-1.5 h-1.5 rounded-full bg-[#00AEEF] animate-pulse" />Live</span>
                </div>
                <div className="space-y-3">
                  {[
                    ["Kottu Roast", "2 × LKR 850", "1,700"],
                    ["Lime Juice (L)", "1 × LKR 450", "450"],
                    ["Chicken Submarine", "1 × LKR 330", "330"],
                  ].map(([name, meta, total]) => (
                    <div key={name} className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.03] border border-white/8 px-3 py-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-5 h-5 rounded-full bg-[#00AEEF]/15 border border-[#00AEEF]/35 flex items-center justify-center shrink-0"><Check className="w-3 h-3 text-[#00AEEF]" /></span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-white truncate">{name}</p>
                          <p className="text-[11px] text-white/42">{meta}</p>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-white tabular-nums">{total}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 pt-4 border-t border-white/10 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] tracking-[0.16em] uppercase text-white/45">Total (incl. VAT)</p>
                    <p className="text-3xl sm:text-4xl font-extrabold text-white tabular-nums mt-1">LKR 2,480</p>
                  </div>
                  <div className="rounded-xl px-5 py-3 bg-gradient-to-r from-[#00AEEF] to-[#2563FF] text-[#050505] font-extrabold text-sm shadow-[0_14px_30px_-14px_rgba(0,174,239,0.7)]">
                    Charge
                  </div>
                </div>
              </div>

              <div className="hero-float absolute -right-2 sm:-right-8 top-10 w-[210px] world-panel p-4 [transform:translateZ(40px)]">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-full bg-[#25D366] flex items-center justify-center"><Send className="w-4 h-4 text-[#053b22]" /></div>
                  <div>
                    <p className="text-xs font-bold text-white">WhatsApp receipt</p>
                    <p className="text-[10px] text-white/45">Sent automatically</p>
                  </div>
                </div>
                <div className="rounded-xl bg-white/[0.04] border border-white/8 p-3 text-[11px] text-white/72 leading-relaxed">
                  Receipt #4821 · LKR 2,480. Thank you for your purchase.
                </div>
              </div>

              <div className="hero-float absolute -left-2 sm:-left-8 bottom-8 world-panel p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#2563FF]/15 border border-[#2563FF]/30 flex items-center justify-center"><PackageCheck className="w-5 h-5 text-[#6ea0ff]" /></div>
                <div>
                  <p className="text-xs font-bold text-white">Stock updated</p>
                  <p className="text-[10px] text-white/45">Inventory moved with the sale</p>
                </div>
              </div>
            </div>
            <div className="md:hidden mt-8">
              <ZyraCharacter speech="One sale can update your whole business. Let me show you." pose="point" size={88} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
