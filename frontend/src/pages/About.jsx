import { motion } from "framer-motion";
import { Target, Users, Scale, Puzzle, Radio, Layers } from "lucide-react";

const OBJ = [
  { icon: Target, t: "Detect automatically", d: "Find dark patterns on shopping pages and screenshots in seconds." },
  { icon: Users, t: "Raise awareness", d: "Teach shoppers to recognise manipulation through reports and quizzes." },
  { icon: Scale, t: "Promote ethical shopping", d: "Encourage transparent design and informed buying decisions." },
];
const FUTURE = [
  { icon: Puzzle, t: "Browser extension", d: "Flag dark patterns live while you browse." },
  { icon: Radio, t: "Real-time monitoring", d: "Track how a store's tactics change over time." },
  { icon: Layers, t: "More categories", d: "Subscription traps, drip pricing, nagging and more." },
];

const Grid = ({ items, prefix }) => (
  <div className="grid md:grid-cols-3 gap-5 mt-6">
    {items.map((o, i) => (
      <motion.div key={o.t} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="glass lift rounded-2xl p-6" data-testid={`${prefix}-${i}`}>
        <o.icon className="w-6 h-6 text-cyan-400" />
        <h3 className="font-display text-lg font-semibold mt-3">{o.t}</h3>
        <p className="text-sm text-slate-400 mt-1">{o.d}</p>
      </motion.div>
    ))}
  </div>
);

export default function About() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 pt-12 sm:pt-16">
      <div className="grid lg:grid-cols-[1.2fr_1fr] gap-10 items-center">
        <div>
          <p className="overline-label">About DarkShield</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mt-2">Analysis of dark patterns in <span className="text-gradient">e-commerce.</span></h1>
          <p className="text-slate-300 mt-5 leading-relaxed">Dark patterns are deceptive design techniques that push shoppers into decisions they wouldn't normally make — fake countdowns, surprise fees, guilt-trip pop-ups and inflated discounts. DarkShield makes them visible.</p>
          <p className="text-slate-400 mt-3 leading-relaxed">Each scan runs a rule-based detection engine that matches known manipulative phrases in the page text, or in text read from your screenshot by on-device OCR. Risk scores weigh each pattern category by how much harm it typically causes.</p>
        </div>
        <div className="neu rounded-3xl p-6 font-mono text-xs space-y-2 text-slate-300" data-testid="about-scoring-card">
          <p className="text-cyan-400">// risk scoring</p>
          <p>Hidden Costs ........ 22 pts</p>
          <p>Fake Urgency ........ 20 pts</p>
          <p>Misleading Discounts  18 pts</p>
          <p>Confirm Shaming ..... 16 pts</p>
          <p>Scarcity ............ 15 pts</p>
          <p>Forced Actions ...... 13 pts</p>
          <p className="pt-2 text-slate-500">+2 per extra instance · capped at 100</p>
          <p><span className="text-emerald-400">0-30 Low</span> · <span className="text-amber-400">31-70 Medium</span> · <span className="text-red-400">71-100 High</span></p>
        </div>
      </div>
      <section className="mt-16"><h2 className="font-display text-2xl font-bold">Objectives</h2><Grid items={OBJ} prefix="about-objective" /></section>
      <section className="mt-16"><h2 className="font-display text-2xl font-bold">Future scope</h2><Grid items={FUTURE} prefix="about-future" /></section>
    </div>
  );
}
