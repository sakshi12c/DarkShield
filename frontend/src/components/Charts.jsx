import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer, Tooltip } from "recharts";
import { PATTERN_META } from "@/data/patterns";

export const PatternRadar = ({ patterns }) => {
  const data = Object.entries(PATTERN_META).map(([k, m]) => {
    const p = patterns.find((x) => x.key === k);
    return { name: m.name.replace("Misleading ", "").replace("Confirm ", "Confirm "), value: p ? p.points : 0 };
  });
  return (
    <div className="h-64" data-testid="pattern-radar-chart">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="62%">
          <PolarGrid stroke="rgba(148,163,184,0.2)" />
          <PolarAngleAxis dataKey="name" tick={{ fill: "#94A3B8", fontSize: 11 }} />
          <Tooltip contentStyle={{ background: "#0F172A", border: "1px solid #334155", borderRadius: 12, color: "#fff" }} />
          <Radar dataKey="value" name="Risk points" stroke="#06B6D4" fill="#3B82F6" fillOpacity={0.35} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export const PatternBars = ({ patterns, total }) => (
  <div className="space-y-4" data-testid="pattern-bars-chart">
    {patterns.length === 0 && <p className="text-sm text-slate-400">No risk contributions.</p>}
    {patterns.map((p) => {
      const c = PATTERN_META[p.key].color;
      const pct = total ? Math.round((p.points / Math.max(total, 1)) * 100) : 0;
      return (
        <div key={p.key}>
          <div className="flex justify-between text-sm"><span>{p.name}</span><span className="font-mono text-slate-400">{p.count} found · {pct}%</span></div>
          <div className="h-2 rounded-full bg-slate-800 mt-1.5 overflow-hidden">
            <div className="h-full rounded-full transition-[width] duration-1000" style={{ width: `${pct}%`, background: c, boxShadow: `0 0 12px ${c}` }} />
          </div>
        </div>
      );
    })}
  </div>
);
