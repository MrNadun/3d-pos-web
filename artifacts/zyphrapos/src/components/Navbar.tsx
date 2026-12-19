import PillNav from "./PillNav";
import { SITE } from "@/lib/site-config";

const logoSvg = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#00AEEF"/><stop offset="100%" stop-color="#2563FF"/></linearGradient></defs><rect width="40" height="40" rx="12" fill="url(#g)"/><text x="20" y="26" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="20" text-anchor="middle" fill="#050505">Z</text></svg>`)}`;

const navItems = [
  { label: "Features", href: "/#features" },
  { label: "Solutions", href: "/#solutions" },
  { label: "Pricing", href: "/#pricing" },
  { label: "View Demo", href: SITE.demoUrl },
];

export function Navbar() {
  return (
    <PillNav
      logo={logoSvg}
      logoAlt="ZyphraPOS"
      items={navItems}
      baseColor="#080B12"
      pillColor="transparent"
      pillTextColor="rgba(255,255,255,0.74)"
      hoveredPillTextColor="#050505"
      ctaLabel="Book a Free Demo"
      ctaHref="/#demo"
      initialLoadAnimation={false}
      ease="power3.out"
    />
  );
}
