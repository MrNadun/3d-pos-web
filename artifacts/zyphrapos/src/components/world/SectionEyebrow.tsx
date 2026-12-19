export function SectionEyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`world-eyebrow ${className}`.trim()}>{children}</p>;
}
