import { ShieldAlert, Timer, Receipt, Percent } from "lucide-react";

const CHIPS = [
  { label: "Fake Urgency", icon: Timer, color: "#EF4444", cls: "float-a -left-4 sm:-left-10 top-10" },
  { label: "Hidden Cost", icon: Receipt, color: "#F59E0B", cls: "float-b -right-2 sm:-right-6 -top-5" },
  { label: "90% OFF?", icon: Percent, color: "#8B5CF6", cls: "float-c left-1/3 -bottom-5" },
];

export const HeroScannerCard = () => (
  <div className="relative [perspective:1200px]" data-testid="hero-scanner-card">
    <div className="relative glass rounded-[28px] p-6 sm:p-8 sm:[transform:rotateY(-8deg)_rotateX(6deg)] transition-transform duration-700 hover:[transform:rotateY(0deg)_rotateX(0deg)] scanlines overflow-hidden">
      <div className="flex items-center justify-between">
        <div className="flex gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-500/70" /><span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" /><span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" /></div>
        <span className="font-mono text-[10px] text-cyan-400 tracking-widest">DS-SCANNER v2</span>
      </div>
      <div className="mt-6 grid grid-cols-[auto_1fr] gap-4 sm:gap-6 items-center">
        <div className="relative w-24 h-24 sm:w-36 sm:h-36 rounded-full border border-cyan-500/30 overflow-hidden neu-inset">
          <div className="absolute inset-0 radar-sweep rounded-full" />
          <div className="absolute inset-5 rounded-full border border-cyan-500/20" />
          <div className="absolute inset-10 rounded-full border border-cyan-500/20" />
          <span className="absolute w-2 h-2 rounded-full bg-red-500 top-6 right-8 shadow-[0_0_10px_#EF4444]" />
          <span className="absolute w-2 h-2 rounded-full bg-amber-400 bottom-8 left-7 shadow-[0_0_10px_#F59E0B]" />
          <ShieldAlert className="absolute inset-0 m-auto w-8 h-8 text-cyan-300" />
        </div>
        <div className="space-y-3 min-w-0">
          <p className="font-mono text-xs text-slate-400 truncate">target: flipkart.com/deals</p>
          {[["Fake Urgency", 82, "#EF4444"], ["Scarcity", 64, "#F59E0B"], ["Discounts", 71, "#8B5CF6"]].map(([n, v, c]) => (
            <div key={n}>
              <div className="flex justify-between text-xs"><span className="text-slate-300">{n}</span><span className="font-mono" style={{ color: c }}>{v}%</span></div>
              <div className="h-1.5 rounded-full bg-slate-800 mt-1 overflow-hidden"><div className="h-full rounded-full" style={{ width: `${v}%`, background: c }} /></div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 flex items-center justify-between rounded-2xl neu px-4 py-3">
        <div><p className="text-xs text-slate-400">Risk score</p><p className="font-display text-2xl font-bold text-amber-400">68<span className="text-sm text-slate-500">/100</span></p></div>
        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/40">Medium Risk</span>
      </div>
      <div className="scan-beam" />
    </div>
    {CHIPS.map(({ label, icon: Icon, color, cls }) => (
      <div key={label} className={`hidden sm:flex absolute ${cls} glass rounded-full px-3 py-2 items-center gap-2 text-xs font-semibold`} style={{ color }}>
        <Icon className="w-3.5 h-3.5" /> {label}
      </div>
    ))}
  </div>
);
