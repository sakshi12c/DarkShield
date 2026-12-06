import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { PATTERN_META } from "@/data/patterns";

export const PatternCard = ({ p, i }) => {
  const meta = PATTERN_META[p.key];
  const Icon = meta.icon;
  return (
    <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.08 }}
      className="glass lift rounded-2xl p-5 sm:p-6" data-testid={`pattern-card-${p.key}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid place-items-center w-10 h-10 rounded-xl shrink-0" style={{ background: `${meta.color}1F`, color: meta.color }}><Icon className="w-5 h-5" /></span>
          <div>
            <p className="font-mono text-[10px] text-slate-500">PATTERN {String(i + 1).padStart(2, "0")}</p>
            <h3 className="font-display text-lg font-semibold leading-tight">{p.name}</h3>
          </div>
        </div>
        <span className="text-xs font-mono rounded-full px-2.5 py-1 shrink-0" style={{ color: meta.color, border: `1px solid ${meta.color}55` }}>+{p.points} pts</span>
      </div>
      <div className="mt-4 space-y-2">
        {p.evidence.slice(0, 3).map((e, k) => (
          <p key={k} className="flex gap-2 text-sm text-slate-200 rounded-lg bg-white/[0.04] border border-slate-700/50 px-3 py-2" data-testid={`pattern-evidence-${p.key}-${k}`}>
            <Quote className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: meta.color }} /> <span className="break-words min-w-0">{e}</span>
          </p>
        ))}
      </div>
      <p className="mt-4 text-sm text-slate-400 leading-relaxed">{p.explanation}</p>
    </motion.div>
  );
};
