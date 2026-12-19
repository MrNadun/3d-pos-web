import { Cloud, MessageCircle, Cpu, Shield, LineChart } from "lucide-react";

const capabilities = [
  { icon: Cloud, label: "Cloud Based" },
  { icon: MessageCircle, label: "WhatsApp Integrated" },
  { icon: Cpu, label: "AI Ready" },
  { icon: Shield, label: "Secure Data" },
  { icon: LineChart, label: "Real-Time Reports" },
];

export function CapabilityStrip() {
  return (
    <section className="relative z-[2] border-y border-white/8 bg-[#080B12]/55 backdrop-blur-sm" aria-label="Platform capabilities">
      <div className="world-container">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-white/5 rounded-none">
          {capabilities.map((item) => (
            <div key={item.label} className="flex items-center gap-3 px-4 py-5 bg-[#080B12]/70">
              <span className="w-9 h-9 rounded-xl bg-[#00AEEF]/10 border border-[#00AEEF]/20 flex items-center justify-center shrink-0">
                <item.icon className="w-4 h-4 text-[#00AEEF]" aria-hidden="true" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/68">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
