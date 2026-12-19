import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, ExternalLink, Mail, MessageCircle, Phone } from "lucide-react";
import { SITE, whatsappHref } from "@/lib/site-config";
import { ZyraCharacter } from "@/components/ZyraCharacter";

gsap.registerPlugin(ScrollTrigger);
const prefersReducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const POINTS = ["See billing, stock and reports on a real screen", "Ask questions about your own counter workflow", "Get a clear quote before any commitment"];

export function LiveDemoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".demo-inner", { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "power2.out", scrollTrigger: { trigger: sectionRef.current, start: "top 78%", once: true } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="demo" className="world-section scroll-mt-24">
      <div className="world-container">
        <div className="demo-inner world-panel world-panel--signal p-8 sm:p-10 lg:p-12 grid lg:grid-cols-[1fr_auto] gap-10 items-center">
          <div>
            <p className="world-eyebrow"><MessageCircle className="w-3.5 h-3.5" />Live demo</p>
            <h2 className="world-h2">See ZyphraPOS in action.</h2>
            <p className="world-lead mt-5">Book a free demo on WhatsApp, or open the live demo and explore at your own pace. We’ll tailor the walkthrough to how your business actually bills and tracks stock.</p>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8">
              {POINTS.map((point) => (
                <li key={point} className="flex items-start gap-2.5 rounded-xl px-4 py-3.5 text-xs leading-relaxed bg-white/[0.03] border border-white/8 text-white/68">
                  <Check className="w-4 h-4 shrink-0 mt-0.5 text-[#00DC64]" aria-hidden="true" />{point}
                </li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-8">
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" data-testid="btn-final-cta" className="world-btn" style={{ background: "linear-gradient(135deg, #25D366, #1da851)", color: "#fff", boxShadow: "0 16px 36px -18px rgba(37,211,102,0.7)" }}>
                <MessageCircle className="w-4 h-4" aria-hidden="true" />Book a Free Demo on WhatsApp
              </a>
              <a href={SITE.demoUrl} target="_blank" rel="noopener noreferrer" data-testid="btn-live-demo" className="world-btn world-btn--primary">
                Open Live Demo <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
            <div className="mt-6 flex flex-col sm:flex-row gap-x-6 gap-y-2 text-sm">
              <a href={`tel:${SITE.phoneE164}`} className="inline-flex items-center gap-2 text-white/60 hover:text-[#00AEEF] transition-colors min-h-[44px]"><Phone className="w-4 h-4" aria-hidden="true" />{SITE.phoneDisplay}</a>
              <a href={`mailto:${SITE.supportEmail}`} className="inline-flex items-center gap-2 text-white/60 hover:text-[#00AEEF] transition-colors min-h-[44px]"><Mail className="w-4 h-4" aria-hidden="true" />{SITE.supportEmail}</a>
            </div>
            <p className="mt-2 text-[11px] text-white/32">The live demo opens in a new tab. Demo requests are handled over WhatsApp or phone.</p>
          </div>
          <div className="hidden lg:block justify-self-end">
            <ZyraCharacter speech="Ready when you are. Let's run your business through it." pose="celebrate" size={120} />
          </div>
        </div>
      </div>
    </section>
  );
}
