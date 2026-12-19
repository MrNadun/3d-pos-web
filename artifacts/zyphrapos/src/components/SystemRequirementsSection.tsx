import React from "react";
import {
  ArrowRight,
  Cloud,
  Laptop,
  MonitorSmartphone,
  Printer,
  ScanBarcode,
  Wifi,
} from "lucide-react";
import { whatsappHref } from "@/lib/site-config";

const REQUIREMENTS = [
  {
    icon: Laptop,
    title: "A modern browser",
    body: "ZyphraPOS runs in a current version of Chrome, Edge, Safari or Firefox on a desktop or laptop.",
  },
  {
    icon: MonitorSmartphone,
    title: "Desktop, laptop or tablet",
    body: "Use it at the counter or on a tablet. The mobile dashboard is designed for quick checks away from the till.",
  },
  {
    icon: Wifi,
    title: "Internet for cloud sync",
    body: "Paid plans sync across devices, branches and channels over the network. The Free plan is positioned for local use.",
  },
  {
    icon: Cloud,
    title: "Optional cloud backup",
    body: "Cloud backup is part of the paid plans. Confirm the backup and retention details that apply to your plan.",
  },
  {
    icon: ScanBarcode,
    title: "Barcode scanner",
    body: "Most keyboard-style barcode scanners work without custom software. Share your model so compatibility can be checked first.",
  },
  {
    icon: Printer,
    title: "Receipt printer",
    body: "Receipt printing depends on your printer and its operating-system driver. Confirm the exact model before purchase.",
  },
];

export function SystemRequirementsSection() {
  return (
    <section id="requirements" className="world-section scroll-mt-24">
      <div className="world-container">
        <div className="text-center mb-12 md:mb-16 max-w-3xl mx-auto">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-[0.14em] mb-6"
            style={{
              background: "rgba(0,174,239,0.1)",
              border: "1px solid rgba(0,174,239,0.25)",
              color: "#00AEEF",
            }}
          >
            <Laptop className="w-3.5 h-3.5" aria-hidden="true" />
            Setup & compatibility
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-5">
            Works With Your{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #00AEEF, #0066cc)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Business Setup
            </span>
          </h2>

          <p className="text-base sm:text-lg leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>
            ZyphraPOS is browser-based, so there is no separate desktop app to install. Check the
            devices and peripherals you already use before you commit.
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {REQUIREMENTS.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.title}
                className="rounded-2xl p-6 h-full"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <span
                  aria-hidden="true"
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{
                    background: "rgba(0,174,239,0.12)",
                    border: "1px solid rgba(0,174,239,0.28)",
                  }}
                >
                  <Icon className="w-4 h-4" style={{ color: "#00AEEF" }} />
                </span>
                <h3 className="text-sm font-bold mb-2" style={{ color: "#fff" }}>
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.58)" }}>
                  {item.body}
                </p>
              </li>
            );
          })}
        </ul>

        <div
          className="mt-8 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
          style={{
            background: "rgba(0,174,239,0.07)",
            border: "1px solid rgba(0,174,239,0.2)",
          }}
        >
          <div>
            <p className="text-sm font-bold mb-1" style={{ color: "#fff" }}>
              Not sure whether your printer or scanner will work?
            </p>
            <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>
              Send us the brand and model before you buy. We will confirm what is supported rather
              than assume it.
            </p>
          </div>
          <a
            href={whatsappHref("Hi! I'd like to check whether my printer, scanner and devices will work with ZyphraPOS.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 shrink-0 min-h-[44px] px-5 py-3 rounded-xl text-sm font-bold text-white transition-transform hover:scale-[1.02]"
            style={{
              background: "linear-gradient(135deg, #00AEEF, #0066cc)",
              boxShadow: "0 14px 30px -16px rgba(0,174,239,0.65)",
            }}
          >
            Check my setup
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <p className="mt-4 text-[11px] leading-relaxed text-center max-w-3xl mx-auto" style={{ color: "rgba(255,255,255,0.32)" }}>
          Compatibility depends on the device, operating system and driver. Hardware is not
          bundled with the subscription, and any setup work outside the agreed installation scope
          is quoted separately.
        </p>
      </div>
    </section>
  );
}

