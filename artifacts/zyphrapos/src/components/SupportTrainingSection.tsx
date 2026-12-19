import React from "react";
import { ArrowRight, Headphones, Settings2, Sparkles, UsersRound } from "lucide-react";
import { whatsappHref } from "@/lib/site-config";

const STEPS = [
  {
    icon: Sparkles,
    label: "01 Â· Choose",
    title: "Pick the plan that fits",
    body: "Start on the Free plan to put a real business through the system, or choose Basic, Professional or Enterprise for more users, branches and support.",
  },
  {
    icon: Settings2,
    label: "02 Â· Install",
    title: "Installation and setup",
    body: "Basic, Professional and Enterprise include a one-time installation fee agreed before work begins; the plan cards show the current amount. The Free plan starts without an installation fee. Custom work is quoted separately.",
  },
  {
    icon: UsersRound,
    label: "03 Â· Onboard",
    title: "Get your team using it",
    body: "We help configure the billing, stock and customer workflows you need. Priority onboarding is included on Enterprise; training scope is confirmed with you during rollout.",
  },
  {
    icon: Headphones,
    label: "04 Â· Support",
    title: "Everyday help after go-live",
    body: "Priority support is included on Professional and Enterprise, with dedicated support on Enterprise. Gmail Support is available as an add-on for teams that prefer email.",
  },
];

export function SupportTrainingSection() {
  return (
    <section id="support" className="world-section scroll-mt-24">
      <div
        aria-hidden="true"
        className="absolute right-0 top-1/4 w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,174,239,0.06) 0%, transparent 70%)" }}
      />

      <div className="world-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16 items-start">
          <div className="lg:sticky lg:top-28">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-[0.14em] mb-6"
              style={{
                background: "rgba(0,174,239,0.1)",
                border: "1px solid rgba(0,174,239,0.25)",
                color: "#00AEEF",
              }}
            >
              <Settings2 className="w-3.5 h-3.5" aria-hidden="true" />
              Support & onboarding
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-5">
              From Installation to{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #00AEEF, #0066cc)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Everyday Support
              </span>
            </h2>

            <p className="text-base sm:text-lg leading-relaxed mb-7" style={{ color: "rgba(255,255,255,0.55)" }}>
              A clear rollout path, with the commercial details agreed up front. Optional add-ons
              are listed openly, and the support level is the one included in your plan.
            </p>

            <a
              href={whatsappHref("Hi! I'd like to discuss installation, onboarding and support for ZyphraPOS.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 rounded-xl text-sm font-bold text-white transition-transform hover:scale-[1.02]"
              style={{
                background: "linear-gradient(135deg, #00AEEF, #0066cc)",
                boxShadow: "0 14px 30px -16px rgba(0,174,239,0.65)",
              }}
            >
              Talk through your rollout
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <p className="mt-4 text-[11px] leading-relaxed" style={{ color: "rgba(255,255,255,0.32)" }}>
              Support hours, channels and training scope are confirmed in your plan or quote.
            </p>
          </div>

          <ol className="space-y-4">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <li
                  key={step.title}
                  className="rounded-2xl p-5 sm:p-6"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <div className="flex items-start gap-4">
                    <span
                      aria-hidden="true"
                      className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        background: "rgba(0,174,239,0.12)",
                        border: "1px solid rgba(0,174,239,0.28)",
                      }}
                    >
                      <Icon className="w-5 h-5" style={{ color: "#00AEEF" }} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] mb-1" style={{ color: "rgba(0,174,239,0.8)" }}>
                        {step.label}
                      </p>
                      <h3 className="text-base font-bold mb-2" style={{ color: "#fff" }}>
                        {step.title}
                      </h3>
                      <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>
                        {step.body}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

