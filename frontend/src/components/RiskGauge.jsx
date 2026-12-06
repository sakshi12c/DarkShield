import { useEffect, useState } from "react";
import { levelColor } from "@/data/patterns";

export const RiskGauge = ({ score = 0, level = "Low", size = 240, testId = "risk-gauge" }) => {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let raf;
    const start = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - start) / 1400);
      setVal(Math.round(score * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [score]);

  const r = 88, c = 2 * Math.PI * r, arc = c * 0.75;
  const color = levelColor(level);
  const offset = arc - (arc * val) / 100;
  return (
    <div className="relative" style={{ width: size, height: size }} data-testid={testId}>
      <div className="absolute inset-6 rounded-full neu-inset" />
      <svg viewBox="0 0 220 220" className="relative w-full h-full -rotate-[225deg]">
        <defs>
          <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#22C55E" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#EF4444" />
          </linearGradient>
        </defs>
        <circle cx="110" cy="110" r={r} fill="none" stroke="rgba(148,163,184,0.12)" strokeWidth="14" strokeDasharray={`${arc} ${c}`} strokeLinecap="round" />
        <circle cx="110" cy="110" r={r} fill="none" stroke={color} strokeWidth="14" strokeDasharray={`${arc} ${c}`} strokeDashoffset={offset} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 10px ${color})` }} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-6xl font-extrabold tabular-nums" style={{ color }} data-testid={`${testId}-score`}>{val}</span>
        <span className="font-mono text-xs text-slate-400 tracking-widest">/ 100</span>
        <span className="mt-2 px-3 py-1 rounded-full text-xs font-semibold" style={{ background: `${color}22`, color, border: `1px solid ${color}55` }} data-testid={`${testId}-level`}>{level} Risk</span>
      </div>
    </div>
  );
};
