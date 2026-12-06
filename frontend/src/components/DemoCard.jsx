import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, Star } from "lucide-react";

const FLAGS = [
  { id: "urgency", text: "Deal ends in 00:04:59", tag: "Fake Urgency", color: "#EF4444" },
  { id: "scarcity", text: "Only 2 left in stock!", tag: "Scarcity", color: "#F59E0B" },
  { id: "discount", text: "MRP ₹4,999  ·  85% OFF", tag: "Misleading Discount", color: "#3B82F6" },
  { id: "fee", text: "+ ₹49 convenience fee at checkout", tag: "Hidden Cost", color: "#EF4444" },
];

export const DemoCard = () => {
  const [xray, setXray] = useState(true);
  return (
    <div className="glass rounded-3xl p-6 sm:p-8" data-testid="interactive-demo-card">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="overline-label">Interactive demo</p>
          <h3 className="font-display text-xl sm:text-2xl font-semibold mt-1">See a product page through DarkShield</h3>
        </div>
        <button onClick={() => setXray(!xray)} data-testid="demo-xray-toggle" className="neu inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium hover:text-cyan-300 transition-colors">
          {xray ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />} {xray ? "Normal view" : "X-Ray view"}
        </button>
      </div>
      <div className="mt-6 grid sm:grid-cols-[160px_1fr] gap-6 rounded-2xl bg-white/[0.03] border border-slate-700/50 p-5 relative overflow-hidden">
        <div className="aspect-square rounded-xl bg-gradient-to-br from-slate-700 to-slate-800 grid place-items-center text-slate-400 text-xs font-mono">PRODUCT</div>
        <div className="space-y-2.5">
          <p className="font-semibold">Wireless Earbuds Pro Max</p>
          <p className="flex items-center gap-1 text-xs text-amber-400">{[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)} <span className="text-slate-400 ml-1">4.6 (12k)</span></p>
          {FLAGS.map((f) => (
            <motion.div key={f.id} layout className="flex flex-wrap items-center gap-2 text-sm" data-testid={`demo-flag-${f.id}`}>
              <span className={`rounded-md px-2 py-0.5 transition-all duration-300 ${xray ? "ring-2" : ""}`} style={xray ? { boxShadow: `0 0 0 2px ${f.color}`, background: `${f.color}1A` } : {}}>{f.text}</span>
              {xray && (
                <motion.span initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full" style={{ color: f.color, border: `1px solid ${f.color}66` }}>{f.tag}</motion.span>
              )}
            </motion.div>
          ))}
          <p className="text-xs text-slate-500 underline">No thanks, I don't want to save money</p>
        </div>
        {xray && <div className="scan-beam" />}
      </div>
    </div>
  );
};
