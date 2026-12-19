export function WorldBackdrop() {
  return (
    <div className="world-backdrop" aria-hidden="true">
      <div className="world-backdrop__base" />
      <div className="world-backdrop__glow world-backdrop__glow--cyan" />
      <div className="world-backdrop__glow world-backdrop__glow--blue" />
      <svg className="world-backdrop__grid" viewBox="0 0 1440 900" preserveAspectRatio="none">
        <defs>
          <linearGradient id="world-grid-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(0,174,239,0)" />
            <stop offset="35%" stopColor="rgba(0,174,239,0.22)" />
            <stop offset="100%" stopColor="rgba(0,174,239,0.02)" />
          </linearGradient>
        </defs>
        <g stroke="url(#world-grid-fade)" strokeWidth="1">
          {[0,120,240,360,480,600,720,840,960,1080,1200,1320,1440].map((x) => (
            <line key={`v${x}`} x1={x} y1="0" x2={x} y2="900" />
          ))}
          {[120,220,320,420,520,620,720,820].map((y) => (
            <line key={`h${y}`} x1="0" y1={y} x2="1440" y2={y} />
          ))}
        </g>
        <path d="M0 620 C 260 560, 460 520, 720 520 C 980 520, 1180 560, 1440 620" fill="none" stroke="rgba(37,99,255,0.25)" strokeWidth="1.5" />
        <path d="M0 700 C 260 640, 460 600, 720 600 C 980 600, 1180 640, 1440 700" fill="none" stroke="rgba(0,174,239,0.18)" strokeWidth="1" />
      </svg>
      <div className="world-backdrop__noise" />
      <div className="world-backdrop__vignette" />
    </div>
  );
}
