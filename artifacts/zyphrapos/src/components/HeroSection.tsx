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
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro.from(".hero-k", { y: 28, opacity: 0, duration: 0.8, stagger: 0.09 });
      intro.from(".hero-stage-3d", { y: 50, opacity: 0, rotateX: 8, scale: 0.96, duration: 1, ease: "power2.out" }, "-=0.55");
      intro.from(".hero-float-card", { y: 30, opacity: 0, stagger: 0.12, duration: 0.7 }, "-=0.55");

      const travel = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: "+=135%",
          pin: ".hero-pin-wrap",
          scrub: 1,
          anticipatePin: 1,
        },
      });

      travel.to(".hero-copy", { yPercent: -18, opacity: 0.12, scale: 0.96, duration: 1 }, 0);
      travel.to(".hero-terminal", { rotateY: -18, rotateX: 10, z: 120, yPercent: -8, scale: 1.04, duration: 1 }, 0);
      travel.to(".hero-float-card--wa", { xPercent: 20, yPercent: -30, z: 140, opacity: 0.9, duration: 1 }, 0);
      travel.to(".hero-float-card--stock", { xPercent: -18, yPercent: 18, z: 90, opacity: 0.9, duration: 1 }, 0);
      travel.to(".hero-grid-plane", { yPercent: -18, scale: 1.12, opacity: 0.55, duration: 1 }, 0);
      travel.to(".hero-orb--a", { xPercent: -18, yPercent: 20, duration: 1 }, 0);
      travel.to(".hero-orb--b", { xPercent: 22, yPercent: -18, duration: 1 }, 0);
      travel.to(".hero-scroll-cue", { opacity: 0, y: 16, duration: 0.2 }, 0);
      travel.to(".hero-stage-3d", { yPercent: -6, duration: 1 }, 0);
      travel.to(".hero-scene", { scale: 0.985, duration: 1 }, 0.2);
    }, ref);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section ref={ref} id="hero" className="immersive-hero" aria-label="ZyphraPOS immersive introduction">
      <div className="hero-pin-wrap">
        <div className="world-container">
          <div className="hero-scene">
            <div className="hero-copy">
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
              <div className="hero-float-card mt-10 hidden md:block">
                <ZyraCharacter speech="Scroll in. One sale will move the whole business." pose="point" size={96} />
              </div>
            </div>

            <div className="hero-stage-3d" aria-label="POS terminal preview that moves with scroll" role="img">
              <div className="hero-depth-layer">
                <div className="hero-grid-plane" />
                <div className="hero-orb hero-orb--a" />
                <div className="hero-orb hero-orb--b" />
              </div>

              <div className="hero-terminal world-panel world-panel--signal p-4 sm:p-6">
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

              <div className="hero-float-card hero-float-card--wa absolute -right-2 sm:-right-8 top-10 w-[220px] world-panel p-4">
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

              <div className="hero-float-card hero-float-card--stock absolute -left-2 sm:-left-8 bottom-8 world-panel p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#2563FF]/15 border border-[#2563FF]/30 flex items-center justify-center"><PackageCheck className="w-5 h-5 text-[#6ea0ff]" /></div>
                <div>
                  <p className="text-xs font-bold text-white">Stock updated</p>
                  <p className="text-[10px] text-white/45">Inventory moved with the sale</p>
                </div>
              </div>
            </div>
          </div>
          <div className="hero-scroll-cue" aria-hidden="true">
            <span className="hero-scroll-cue__line" />
            <span>Scroll to travel inside</span>
          </div>
        </div>
      </div>
    </section>
  );
}

