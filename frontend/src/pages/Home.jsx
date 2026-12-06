import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, FileText, Brain, ScanSearch } from "lucide-react";
import { HeroScannerCard } from "@/components/HeroScannerCard";
import { DemoCard } from "@/components/DemoCard";
import { PATTERN_META } from "@/data/patterns";

const fade = (d = 0) => ({ initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6, delay: d } });

const STATS = [["6", "Pattern categories"], ["<10s", "Scan time"], ["PDF", "Audit reports"]];
const STEPS = [
  { icon: ScanSearch, title: "Paste a URL or drop a screenshot", text: "One click presets for Amazon, Flipkart, Myntra and Meesho." },
  { icon: Brain, title: "Rule-based detection engine", text: "Pattern rules match known manipulative phrases in page text or screenshot text read by OCR." },
  { icon: FileText, title: "Get a risk report", text: "Risk score, evidence, explanations and a downloadable PDF." },
];

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8">
      <section className="pt-14 sm:pt-20 pb-16 grid lg:grid-cols-[1.1fr_1fr] gap-14 lg:gap-10 items-center">
        <motion.div {...fade()} className="space-y-7">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]" data-testid="hero-title">
            Expose hidden traps <span className="text-gradient">before you checkout.</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">DarkShield scans shopping pages and screenshots for fake urgency, hidden costs, confirm-shaming and more — then tells you exactly how risky a page is.</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/scanner" data-testid="hero-start-scan-btn" className="btn-glow inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold">Start Scan <ArrowRight className="w-4 h-4" /></Link>
          </div>
          <div className="flex flex-wrap gap-8 pt-2">
            {STATS.map(([v, l]) => (
              <div key={l}><p className="font-display text-2xl font-bold">{v}</p><p className="text-xs text-slate-400">{l}</p></div>
            ))}
          </div>
        </motion.div>
        <motion.div {...fade(0.15)} className="px-0 sm:px-10"><HeroScannerCard /></motion.div>
      </section>

      <motion.section {...fade()} className="py-10"><DemoCard /></motion.section>

      <section className="py-16">
        <motion.div {...fade()} className="max-w-2xl">
          <p className="overline-label">Detection taxonomy</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mt-2">Six tricks DarkShield catches</h2>
        </motion.div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Object.entries(PATTERN_META).map(([k, p], i) => (
            <motion.div key={k} {...fade(i * 0.06)} className="glass lift rounded-2xl p-6" data-testid={`pattern-info-${k}`}>
              <span className="grid place-items-center w-11 h-11 rounded-xl" style={{ background: `${p.color}1F`, color: p.color }}><p.icon className="w-5 h-5" /></span>
              <h3 className="font-display text-lg font-semibold mt-4">{p.name}</h3>
              <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">{p.desc}</p>
              <div className="flex flex-wrap gap-2 mt-4">{p.examples.map((e) => <span key={e} className="text-[11px] font-mono rounded-md bg-white/5 border border-slate-700/60 px-2 py-1 text-slate-300">"{e}"</span>)}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-16 grid lg:grid-cols-3 gap-5">
        {STEPS.map((s, i) => (
          <motion.div key={s.title} {...fade(i * 0.1)} className="neu rounded-2xl p-7">
            <span className="font-mono text-xs text-cyan-400">0{i + 1}</span>
            <s.icon className="w-6 h-6 mt-3 text-[#3B82F6]" />
            <h3 className="font-display text-lg font-semibold mt-3">{s.title}</h3>
            <p className="text-sm text-slate-400 mt-1.5">{s.text}</p>
          </motion.div>
        ))}
      </section>

      <motion.section {...fade()} className="py-10">
        <div className="relative glass rounded-3xl p-8 sm:p-12 overflow-hidden">
          <div className="ds-orb w-72 h-72 -right-10 -top-10 bg-[#8B5CF6]/30" />
          <h2 className="relative font-display text-3xl sm:text-4xl font-bold tracking-tight max-w-xl">Shopping today? Scan the page first.</h2>
          <p className="relative text-slate-300 mt-3 max-w-lg">It takes under 10 seconds and could save you from a manipulated purchase.</p>
          <Link to="/scanner" data-testid="cta-scan-btn" className="relative mt-6 btn-glow inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-semibold">Open scanner <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </motion.section>
    </div>
  );
}
