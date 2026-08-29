import type { ReactNode } from "react";
import { StarMark } from "./icons";

const BULB_COLORS = ["bulb-gold", "bulb-berry", "bulb-cream", "bulb-pine"] as const;

export function ChristmasLights({ count = 16 }: { count?: number }) {
  return (
    <div className="light-wire flex items-start justify-between px-2" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className={`bulb ${BULB_COLORS[i % BULB_COLORS.length]}`}
          style={{ animationDelay: `${(i % 7) * 0.28}s`, marginTop: i % 2 === 0 ? 2 : 8 }}
        />
      ))}
    </div>
  );
}

const SPARKS = [
  { top: "12%", left: "8%", delay: "0s" },
  { top: "22%", left: "18%", delay: "0.6s" },
  { top: "16%", left: "78%", delay: "1.1s" },
  { top: "28%", left: "88%", delay: "0.3s" },
  { top: "38%", left: "6%", delay: "1.8s" },
  { top: "48%", left: "92%", delay: "0.9s" },
  { top: "58%", left: "14%", delay: "1.4s" },
  { top: "18%", left: "52%", delay: "2s" },
];

export function Sparkles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {SPARKS.map((s, i) => (
        <span
          key={i}
          className="spark"
          style={{ top: s.top, left: s.left, animationDelay: s.delay }}
        />
      ))}
    </div>
  );
}

export function OrnamentDivider() {
  return (
    <div className="ornament-divider mx-auto max-w-md py-2" aria-hidden="true">
      <StarMark size={14} className="text-gold shrink-0" />
    </div>
  );
}

export function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-gold-dim mb-3 flex items-center justify-center gap-2 text-center text-xs font-semibold tracking-[0.22em] uppercase">
      <StarMark size={12} />
      {children}
      <StarMark size={12} />
    </p>
  );
}
