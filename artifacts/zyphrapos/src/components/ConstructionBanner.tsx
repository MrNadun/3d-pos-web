import { useLayoutEffect, useRef, useState } from "react";
import { HardHat, X } from "lucide-react";
import gsap from "gsap";
import "./ConstructionBanner.css";

const STORAGE_KEY = "zyphra-construction-notice-dismissed";

const MESSAGES = [
  "Under construction",
  "ZyphraPOS is still being built",
  "Prices & plans are subject to change",
  "Features are being fine-tuned",
  "Thanks for your patience",
] as const;

function MessageGroup() {
  return (
    <div className="construction-marquee__group">
      {MESSAGES.map((message) => (
        <span key={message} className="construction-message">
          {message}
          <span className="construction-sep" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

export function ConstructionBanner() {
  const [dismissed, setDismissed] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return window.sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      return false;
    }
  });
  const bannerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    document.body.classList.toggle("construction-banner-open", !dismissed);
    return () => document.body.classList.remove("construction-banner-open");
  }, [dismissed]);

  const dismiss = () => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* storage can be unavailable in private modes */
    }

    const el = bannerRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || reduce) {
      setDismissed(true);
      return;
    }

    gsap.to(el, {
      yPercent: -100,
      autoAlpha: 0,
      duration: 0.35,
      ease: "power2.in",
      onComplete: () => setDismissed(true),
    });
  };

  if (dismissed) return null;

  return (
    <div
      ref={bannerRef}
      className="construction-banner"
      role="region"
      aria-label="Site announcement"
    >
      <span className="construction-badge">
        <span className="construction-pulse" aria-hidden="true" />
        <HardHat className="construction-badge__icon" aria-hidden="true" />
        <span className="construction-badge__label">Preview build</span>
      </span>

      <div className="construction-marquee" aria-hidden="true">
        <div className="construction-marquee__track">
          <MessageGroup />
          <MessageGroup />
        </div>
      </div>

      <p className="construction-static" aria-hidden="true">
        Under construction — prices &amp; plans are subject to change
      </p>

      <p className="sr-only">
        ZyphraPOS is under construction. Prices and plans are subject to change.
      </p>

      <button
        type="button"
        className="construction-dismiss"
        onClick={dismiss}
        aria-label="Dismiss construction notice"
      >
        <X aria-hidden="true" />
      </button>
    </div>
  );
}
