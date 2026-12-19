import React from "react";
import { Link } from "wouter";
import { SiWhatsapp } from "react-icons/si";
import { LEGAL_LINKS } from "@/lib/legal-config";
import { SITE, whatsappHref } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="relative z-[1] pt-16 pb-8 border-t border-white/8 bg-[#050505]/70">
      <div className="world-container">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2">
            <div className="text-2xl font-extrabold tracking-[-0.03em] text-white mb-2">{SITE.brandName}</div>
            <p className="text-white/55 text-sm mb-6">Beyond Point of Sale.</p>
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-white/65 hover:text-[#00AEEF] transition-colors min-h-[44px]">
              <SiWhatsapp className="w-5 h-5" aria-hidden="true" />Chat with us on WhatsApp
            </a>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-white">Product</h4>
            <ul className="space-y-2 text-sm text-white/55">
              <li><a href="/#features" className="hover:text-[#00AEEF]">Features</a></li>
              <li><a href="/#solutions" className="hover:text-[#00AEEF]">Solutions</a></li>
              <li><a href="/#pricing" className="hover:text-[#00AEEF]">Pricing</a></li>
              <li><a href="/#difference" className="hover:text-[#00AEEF]">Why ZyphraPOS</a></li>
              <li><a href="/#whatsapp" className="hover:text-[#00AEEF]">WhatsApp Automation</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-white">Company</h4>
            <ul className="space-y-2 text-sm text-white/55">
              <li><a href="/#demo" className="hover:text-[#00AEEF]">Book a Demo</a></li>
              <li><a href="/#problem" className="hover:text-[#00AEEF]">Savings Estimator</a></li>
              <li><a href="/#support" className="hover:text-[#00AEEF]">Support & Onboarding</a></li>
              <li><a href="/#requirements" className="hover:text-[#00AEEF]">System Requirements</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-white">Legal</h4>
            <ul className="space-y-2 text-sm text-white/55">
              {LEGAL_LINKS.map((link) => (<li key={link.href}><Link href={link.href} className="hover:text-[#00AEEF]">{link.label}</Link></li>))}
            </ul>
            <div className="mt-6 pt-4 border-t border-white/10 space-y-1">
              <a href={`mailto:${SITE.supportEmail}`} className="block text-sm text-white/55 hover:text-[#00AEEF]">{SITE.supportEmail}</a>
              <a href={`tel:${SITE.phoneE164}`} className="block text-sm text-white/55 hover:text-[#00AEEF]">{SITE.phoneDisplay}</a>
            </div>
          </div>
        </div>
        <div className="text-center text-xs text-white/35 border-t border-white/8 pt-8">
          &copy; {new Date().getFullYear()} {SITE.brandName}. All rights reserved. Built for Sri Lanka.
        </div>
      </div>
    </footer>
  );
}
