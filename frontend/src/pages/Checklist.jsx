import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ShieldCheck, AlertTriangle, Siren, RotateCcw, ListChecks, ScanLine } from "lucide-react";
import { getScan } from "@/lib/api";

const CHECKS = [
  { id: "price", t: "The final price matches expectations", d: "The checkout total equals the price you saw on the product page." },
  { id: "charges", t: "No hidden charges are added", d: "No surprise convenience, platform, handling or packaging fees." },
  { id: "subs", t: "No unnecessary subscriptions are selected", d: "No pre-ticked memberships, insurance or add-ons in your cart." },
  { id: "returns", t: "Return and refund policies are clearly visible", d: "You can find the return window and refund terms easily." },
  { id: "discount", t: "The discount appears genuine", d: "The 'original' price is realistic and similar on other stores." },
];

const verdict = (n) => {
  if (n >= 4) return { key: "safe", title: "Safe to Proceed", sub: "Most checks passed", text: "The website appears transparent and the purchase conditions are clear.", color: "#22C55E", icon: ShieldCheck };
  if (n >= 2) return { key: "caution", title: "Proceed with Caution", sub: "Some important details need attention", text: "Review charges and return policies before purchasing.", color: "#F59E0B", icon: AlertTriangle };
  return { key: "high", title: "High Risk", sub: "Multiple warning signs detected", text: "Multiple warning signs detected. Review carefully before proceeding.", color: "#EF4444", icon: Siren };
};

const Item = ({ c, on, toggle, disabled }) => (
  <button onClick={toggle} disabled={disabled} data-testid={`checklist-item-${c.id}`} aria-pressed={on}
    className={`w-full text-left flex gap-4 items-start rounded-2xl p-4 sm:p-5 border transition-colors duration-200 ${on ? "border-emerald-500/60 bg-emerald-500/10" : "border-slate-700/60 bg-white/[0.03] hover:border-cyan-500/50"}`}>
    <span className={`mt-0.5 grid place-items-center w-7 h-7 rounded-lg shrink-0 transition-colors duration-200 ${on ? "bg-emerald-500 shadow-[0_0_16px_rgba(34,197,94,0.6)]" : "neu-inset"}`}>
      <AnimatePresence>{on && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><Check className="w-4 h-4" strokeWidth={3} /></motion.span>}</AnimatePresence>
    </span>
    <span><span className="block font-semibold">{c.t}</span><span className="block text-sm text-slate-400 mt-0.5">{c.d}</span></span>
  </button>
);

const Verdict = ({ v, n, onReset }) => (
  <motion.div initial={{ opacity: 0, scale: 0.9, rotateX: 20 }} animate={{ opacity: 1, scale: 1, rotateX: 0 }} transition={{ type: "spring", bounce: 0.35 }}
    className="mt-6 rounded-3xl p-6 sm:p-8 text-center relative overflow-hidden neu" style={{ boxShadow: `0 0 0 1px ${v.color}55, 0 20px 60px ${v.color}22` }} data-testid="checklist-verdict">
    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.15, type: "spring" }} className="mx-auto grid place-items-center w-16 h-16 rounded-2xl" style={{ background: `${v.color}22`, color: v.color }}>
      <v.icon className="w-8 h-8" />
    </motion.div>
    <h2 className="font-display text-3xl font-bold mt-4" style={{ color: v.color }} data-testid="checklist-verdict-title">{v.title}</h2>
    <p className="text-sm font-mono text-slate-400 mt-1" data-testid="checklist-verdict-sub">{v.sub} · {n}/5 checks passed</p>
    <p className="text-slate-200 mt-3" data-testid="checklist-verdict-text">{v.text}</p>
    <button onClick={onReset} data-testid="checklist-reset-btn" className="mt-6 neu rounded-full px-5 py-2.5 text-sm font-semibold inline-flex items-center gap-2 hover:text-cyan-300 transition-colors"><RotateCcw className="w-4 h-4" /> Start over</button>
  </motion.div>
);

export default function Checklist() {
  const [params] = useSearchParams();
  const scanId = params.get("scan");
  const [site, setSite] = useState("");
  const [checked, setChecked] = useState({});
  const [done, setDone] = useState(false);
  useEffect(() => { if (scanId) getScan(scanId).then((s) => setSite(s.website_name)).catch(() => {}); }, [scanId]);

  const n = Object.values(checked).filter(Boolean).length;
  const reset = () => { setChecked({}); setDone(false); };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-8 pt-12 sm:pt-16">
      <p className="overline-label">Smart buyer checklist</p>
      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mt-2">Check before you <span className="text-gradient">pay.</span></h1>
      <p className="text-slate-400 mt-3">{site ? <>Verifying your purchase on <span className="text-white font-semibold" data-testid="checklist-site-name">{site}</span>. </> : null}Tick each item that is true for your order.</p>

      <div className="mt-8 [perspective:1200px]">
        <div className="glass rounded-[28px] p-5 sm:p-8 transition-transform duration-500 hover:[transform:rotateX(2deg)]" data-testid="checklist-card">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 font-semibold"><ListChecks className="w-5 h-5 text-cyan-400" /> 5-point check</span>
            <span className="font-mono text-sm text-slate-300" data-testid="checklist-progress-text">{n}/5</span>
          </div>
          <div className="h-2 rounded-full bg-slate-800 mt-3 overflow-hidden" data-testid="checklist-progress-bar">
            <motion.div className="h-full bg-gradient-to-r from-[#3B82F6] via-[#06B6D4] to-[#22C55E]" animate={{ width: `${(n / 5) * 100}%` }} transition={{ duration: 0.4 }} />
          </div>
          <div className="mt-6 space-y-3">
            {CHECKS.map((c) => <Item key={c.id} c={c} on={!!checked[c.id]} disabled={done} toggle={() => setChecked((s) => ({ ...s, [c.id]: !s[c.id] }))} />)}
          </div>
          {!done && (
            <button onClick={() => { setDone(true); setTimeout(() => document.querySelector("[data-testid=checklist-verdict]")?.scrollIntoView({ behavior: "smooth", block: "center" }), 150); }} data-testid="checklist-submit-btn" className="mt-6 w-full btn-glow rounded-2xl py-4 font-semibold">Get Final Recommendation</button>
          )}
        </div>
      </div>
      {done && <Verdict v={verdict(n)} n={n} onReset={reset} />}
      {!scanId && (
        <p className="mt-6 text-sm text-slate-400">Haven't scanned the store yet? <Link to="/scanner" data-testid="checklist-scan-link" className="text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1"><ScanLine className="w-3.5 h-3.5" /> Scan it first</Link></p>
      )}
    </div>
  );
}
