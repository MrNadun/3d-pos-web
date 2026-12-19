import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { whatsappHref } from "@/lib/site-config";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function WhatsAppFloat() {
  const [showTooltip, setShowTooltip] = useState(false);
  const btnRef = useRef<HTMLAnchorElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLSpanElement>(null);

  const href = whatsappHref();

  useEffect(() => {
    // Entry animation — slide up from bottom after 2s
    const btn = btnRef.current;
    if (!btn) return;

    if (prefersReducedMotion()) {
      gsap.set(btn, { y: 0, opacity: 1 });
      if (pulseRef.current) gsap.set(pulseRef.current, { opacity: 0 });
      return;
    }

    gsap.fromTo(
      btn,
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "back.out(1.4)", delay: 2 }
    );

    // Continuous pulse ring
    const pulse = pulseRef.current;
    if (pulse) {
      gsap.to(pulse, {
        scale: 2,
        opacity: 0,
        duration: 1.6,
        ease: "power2.out",
        repeat: -1,
        repeatDelay: 0.8,
      });
    }
  }, []);

  const handleEnter = () => {
    setShowTooltip(true);
    if (btnRef.current) {
      gsap.to(btnRef.current, { scale: 1.1, duration: 0.2, ease: "power2.out" });
    }
    if (tooltipRef.current) {
      gsap.fromTo(
        tooltipRef.current,
        { opacity: 0, x: 10 },
        { opacity: 1, x: 0, duration: 0.22, ease: "power2.out" }
      );
    }
  };

  const handleLeave = () => {
    if (tooltipRef.current) {
      gsap.to(tooltipRef.current, {
        opacity: 0,
        x: 10,
        duration: 0.15,
        ease: "power2.in",
        onComplete: () => setShowTooltip(false),
      });
    }
    if (btnRef.current) {
      gsap.to(btnRef.current, { scale: 1, duration: 0.2, ease: "power2.out" });
    }
  };

  return (
    <div
      className="fixed bottom-6 right-6 flex items-center gap-3"
      style={{ zIndex: 9999 }}
    >
      {/* Tooltip */}
      {showTooltip && (
        <div
          ref={tooltipRef}
          className="rounded-xl px-4 py-3 text-sm font-semibold whitespace-nowrap shadow-2xl"
          style={{
            background: "#111",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "rgba(255,255,255,0.88)",
            backdropFilter: "blur(12px)",
          }}
        >
          Chat with us on WhatsApp
          {/* Arrow */}
          <span
            className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-3 h-3 rotate-45"
            style={{ background: "#111", border: "1px solid rgba(255,255,255,0.1)", borderLeft: "none", borderBottom: "none" }}
          />
        </div>
      )}

      {/* Button */}
      <a
        ref={btnRef}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        className="relative flex items-center justify-center rounded-full shadow-2xl"
        style={{
          width: 58,
          height: 58,
          background: "linear-gradient(135deg, #25D366 0%, #1da851 100%)",
          boxShadow: "0 4px 24px rgba(37,211,102,0.45), 0 0 0 3px rgba(37,211,102,0.15)",
          flexShrink: 0,
          opacity: 0,
        }}
      >
        {/* Pulse ring */}
        <span
          ref={pulseRef}
          className="absolute inset-0 rounded-full"
          style={{
            background: "rgba(37,211,102,0.35)",
            transformOrigin: "center",
          }}
        />

        {/* WhatsApp SVG icon */}
        <svg
          viewBox="0 0 32 32"
          width="28"
          height="28"
          fill="white"
          xmlns="http://www.w3.org/2000/svg"
          style={{ position: "relative", zIndex: 1 }}
        >
          <path d="M16 2C8.268 2 2 8.268 2 16c0 2.478.674 4.797 1.848 6.785L2 30l7.43-1.816A13.93 13.93 0 0 0 16 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.5a11.44 11.44 0 0 1-5.838-1.598l-.418-.248-4.41 1.078 1.115-4.28-.272-.44A11.457 11.457 0 0 1 4.5 16C4.5 9.649 9.649 4.5 16 4.5S27.5 9.649 27.5 16 22.351 27.5 16 27.5zm6.29-8.558c-.344-.172-2.036-1.004-2.352-1.118-.316-.115-.547-.172-.777.172-.23.344-.891 1.118-1.093 1.348-.2.23-.402.258-.746.086-.344-.172-1.452-.535-2.766-1.707-1.022-.912-1.712-2.038-1.912-2.382-.2-.344-.021-.53.15-.7.155-.153.344-.402.516-.602.172-.2.23-.344.344-.574.115-.23.058-.43-.029-.602-.086-.172-.777-1.873-1.064-2.563-.28-.674-.564-.582-.777-.594l-.66-.011c-.23 0-.602.086-.917.43-.316.344-1.204 1.176-1.204 2.867s1.233 3.326 1.404 3.555c.172.23 2.427 3.706 5.88 5.197.822.354 1.463.566 1.963.724.825.262 1.576.225 2.17.136.662-.099 2.036-.832 2.322-1.635.287-.803.287-1.492.2-1.635-.086-.143-.316-.23-.66-.402z" />
        </svg>
      </a>
    </div>
  );
}
