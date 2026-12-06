import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";

const STEPS = ["Scanning Website...", "Detecting Patterns...", "Calculating Risk...", "Preparing Results..."];

export const ScanningOverlay = ({ target }) => {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setStep((s) => Math.min(s + 1, STEPS.length - 1)), 1500);
    return () => clearInterval(t);
  }, []);
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-[60] grid place-items-center bg-[#0F172A]/90 backdrop-blur-xl px-4" data-testid="scanning-overlay">
      <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} className="glass rounded-3xl p-8 sm:p-10 w-full max-w-md text-center relative overflow-hidden">
        <div className="relative mx-auto w-40 h-40 rounded-full border border-cyan-500/30 overflow-hidden">
          <div className="absolute inset-0 radar-sweep rounded-full" />
          <div className="absolute inset-6 rounded-full border border-cyan-500/20" />
          <div className="absolute inset-12 rounded-full border border-cyan-500/20" />
          <div className="absolute inset-0 grid place-items-center font-mono text-2xl font-bold text-cyan-300">{Math.round(((step + 1) / STEPS.length) * 100)}%</div>
        </div>
        <p className="mt-6 overline-label">Deep scan in progress</p>
        <p className="mt-1 text-sm text-slate-400 truncate" data-testid="scanning-target">{target}</p>
        <ul className="mt-6 space-y-3 text-left">
          {STEPS.map((s, i) => (
            <li key={s} className={`flex items-center gap-3 text-sm transition-colors duration-300 ${i <= step ? "text-white" : "text-slate-600"}`} data-testid={`scan-step-${i}`}>
              {i < step ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : i === step ? <Loader2 className="w-4 h-4 text-cyan-400 animate-spin" /> : <span className="w-4 h-4 rounded-full border border-slate-700" />}
              {s}
            </li>
          ))}
        </ul>
        <div className="mt-6 h-1.5 rounded-full bg-slate-800 overflow-hidden">
          <motion.div className="h-full bg-gradient-to-r from-[#3B82F6] via-[#06B6D4] to-[#8B5CF6]" animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }} transition={{ duration: 0.8 }} />
        </div>
      </motion.div>
    </motion.div>
  );
};
