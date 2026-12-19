import React from "react";

type ZyraPose = "welcome" | "point" | "thinking" | "celebrate";

export function ZyraCharacter({
  speech,
  className = "",
  pose = "welcome",
  size = 120,
}: {
  speech?: string;
  className?: string;
  pose?: ZyraPose;
  size?: number;
}) {
  const eyeY = pose === "thinking" ? 44 : 45;
  const mouth =
    pose === "celebrate"
      ? "M54 58 Q60 64 66 58"
      : pose === "thinking"
      ? "M56 59 L64 59"
      : "M55 57 Q60 61 65 57";
  return (
    <div className={`zyra-guide ${className}`.trim()}>
      {speech && (
        <div className="zyra-guide__bubble" role="status" aria-live="polite">
          <span className="zyra-guide__name">Zyra</span>
          {speech}
        </div>
      )}
      <svg
        className="zyra-guide__avatar"
        width={size}
        height={Math.round(size * 1.25)}
        viewBox="0 0 120 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Zyra, AI assistant"
        role="img"
      >
        <defs>
          <linearGradient id="zyra-skin" x1="60" y1="18" x2="60" y2="90" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00AEEF" />
            <stop offset="1" stopColor="#2563FF" />
          </linearGradient>
          <linearGradient id="zyra-body" x1="60" y1="78" x2="60" y2="145" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00AEEF" stopOpacity="0.9" />
            <stop offset="1" stopColor="#2563FF" stopOpacity="0.15" />
          </linearGradient>
          <filter id="zyra-glow" x="-20%" y="-10%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {/* halo */}
        <ellipse cx="60" cy="118" rx="34" ry="8" fill="rgba(0,174,239,0.18)" />
        {/* hair/back */}
        <path d="M34 52 C28 40 34 20 60 18 C86 20 92 40 86 52 L84 78 C76 86 44 86 36 78 Z" fill="#0D1320" stroke="rgba(0,174,239,0.45)" strokeWidth="1.5" />
        {/* body */}
        <path d="M42 84 Q60 72 78 84 L88 140 L32 140 Z" fill="url(#zyra-body)" stroke="rgba(0,174,239,0.35)" />
        <path d="M52 86 L60 102 L68 86" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
        {/* neck */}
        <rect x="54" y="72" width="12" height="12" rx="4" fill="#9fdcf3" />
        {/* face */}
        <ellipse cx="60" cy="50" rx="24" ry="26" fill="#dff6ff" />
        <ellipse cx="60" cy="50" rx="24" ry="26" fill="url(#zyra-skin)" fillOpacity="0.12" />
        {/* bangs */}
        <path d="M38 48 C38 30 48 24 60 24 C72 24 82 30 82 48 C76 42 70 44 64 40 C58 46 50 44 44 40 C42 44 40 46 38 48 Z" fill="#0D1320" stroke="rgba(0,174,239,0.35)" />
        {/* eyes */}
        <g filter="url(#zyra-glow)">
          <ellipse cx="51" cy={eyeY} rx="3.2" ry={pose === "celebrate" ? 2 : 3.8} fill="#050505" />
          <ellipse cx="69" cy={eyeY} rx="3.2" ry={pose === "celebrate" ? 2 : 3.8} fill="#050505" />
          <circle cx="52.5" cy={eyeY - 1.2} r="1" fill="#00AEEF" />
          <circle cx="70.5" cy={eyeY - 1.2} r="1" fill="#00AEEF" />
        </g>
        {/* cheeks */}
        <ellipse cx="44" cy="54" rx="3" ry="1.8" fill="rgba(0,174,239,0.25)" />
        <ellipse cx="76" cy="54" rx="3" ry="1.8" fill="rgba(0,174,239,0.25)" />
        {/* mouth */}
        <path d={mouth} stroke="#1a3a4a" strokeWidth="1.6" strokeLinecap="round" />
        {/* headset */}
        <path d="M36 50 C36 32 44 24 60 24 C76 24 84 32 84 50" stroke="rgba(0,174,239,0.8)" strokeWidth="2" />
        <rect x="32" y="46" width="6" height="10" rx="2" fill="#00AEEF" />
        <rect x="82" y="46" width="6" height="10" rx="2" fill="#00AEEF" />
        {/* badge */}
        <circle cx="72" cy="98" r="6" fill="rgba(5,5,5,0.7)" stroke="rgba(0,174,239,0.7)" />
        <path d="M72 95 L72 98 L74.5 99.5" stroke="#00AEEF" strokeWidth="1" strokeLinecap="round" />
      </svg>
    </div>
  );
}
