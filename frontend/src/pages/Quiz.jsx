import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, Award } from "lucide-react";
import { QUIZ, awarenessLevel } from "@/data/quiz";

const Summary = ({ answers, onRestart }) => {
  const score = answers.filter((a, i) => a === QUIZ[i].answer).length;
  const lvl = awarenessLevel(score, QUIZ.length);
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} data-testid="quiz-results">
      <div className="glass rounded-3xl p-8 text-center relative overflow-hidden">
        <div className="ds-orb w-60 h-60 left-1/2 -translate-x-1/2 -top-20" style={{ background: `${lvl.color}33` }} />
        <Award className="relative w-12 h-12 mx-auto" style={{ color: lvl.color }} />
        <p className="relative font-display text-6xl font-extrabold mt-3" data-testid="quiz-final-score">{score}<span className="text-2xl text-slate-500">/{QUIZ.length}</span></p>
        <p className="relative text-sm text-slate-400" data-testid="quiz-correct-count">{score} correct answers</p>
        <p className="relative mt-4 inline-block rounded-full px-4 py-1.5 font-semibold" style={{ color: lvl.color, background: `${lvl.color}1A`, border: `1px solid ${lvl.color}55` }} data-testid="quiz-awareness-level">{lvl.label}</p>
        <p className="relative text-slate-300 mt-3">{lvl.note}</p>
        <button onClick={onRestart} data-testid="quiz-restart-btn" className="relative mt-6 btn-glow rounded-full px-6 py-3 font-semibold inline-flex items-center gap-2"><RotateCcw className="w-4 h-4" /> Retake quiz</button>
      </div>
      <div className="mt-8 space-y-3">
        {QUIZ.map((q, i) => {
          const ok = answers[i] === q.answer;
          return (
            <div key={i} className="neu rounded-2xl p-5" data-testid={`quiz-review-${i}`}>
              <p className="flex gap-2 font-semibold">{ok ? <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" /> : <XCircle className="w-5 h-5 text-red-400 shrink-0" />}{q.q}</p>
              <p className="text-sm mt-2 text-emerald-300">Answer: {q.options[q.answer]}</p>
              {!ok && <p className="text-sm text-red-300">You chose: {q.options[answers[i]]}</p>}
              <p className="text-sm text-slate-400 mt-2">{q.explain}</p>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default function Quiz() {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [picked, setPicked] = useState(null);
  const done = answers.length === QUIZ.length;
  const q = QUIZ[idx];

  const next = () => {
    const a = [...answers, picked];
    setAnswers(a);
    setPicked(null);
    if (a.length < QUIZ.length) setIdx(idx + 1);
  };
  const restart = () => { setIdx(0); setAnswers([]); setPicked(null); };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-8 pt-12 sm:pt-16">
      <p className="overline-label">Awareness quiz</p>
      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mt-2">Can you spot the <span className="text-gradient">trap?</span></h1>
      <div className="mt-10">
        {done ? <Summary answers={answers} onRestart={restart} /> : (
          <div className="glass rounded-3xl p-6 sm:p-8" data-testid="quiz-card">
            <div className="flex justify-between text-xs font-mono text-slate-400"><span data-testid="quiz-progress">Question {idx + 1} / {QUIZ.length}</span><span>{Math.round((idx / QUIZ.length) * 100)}%</span></div>
            <div className="h-1.5 bg-slate-800 rounded-full mt-2 overflow-hidden"><motion.div className="h-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6]" animate={{ width: `${(idx / QUIZ.length) * 100}%` }} /></div>
            <AnimatePresence mode="wait">
              <motion.div key={idx} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
                <h2 className="font-display text-xl sm:text-2xl font-semibold mt-6 leading-snug" data-testid="quiz-question">{q.q}</h2>
                <div className="mt-6 grid gap-3">
                  {q.options.map((o, i) => {
                    const reveal = picked !== null;
                    const correct = reveal && i === q.answer;
                    const wrong = reveal && i === picked && i !== q.answer;
                    return (
                      <button key={i} disabled={reveal} onClick={() => setPicked(i)} data-testid={`quiz-option-${i}`}
                        className={`text-left rounded-2xl px-5 py-4 border transition-colors duration-200 ${correct ? "border-emerald-500 bg-emerald-500/10" : wrong ? "border-red-500 bg-red-500/10" : "border-slate-700/70 bg-white/[0.03] hover:border-cyan-500/50 hover:bg-cyan-500/5"}`}>
                        <span className="font-mono text-xs text-slate-500 mr-3">{String.fromCharCode(65 + i)}</span>{o}
                      </button>
                    );
                  })}
                </div>
                {picked !== null && (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-5 neu rounded-2xl p-4 text-sm text-slate-300" data-testid="quiz-explanation">
                    <span className={picked === q.answer ? "text-emerald-400 font-semibold" : "text-red-400 font-semibold"}>{picked === q.answer ? "Correct! " : "Not quite. "}</span>{q.explain}
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>
            <div className="mt-6 flex justify-end">
              <button disabled={picked === null} onClick={next} data-testid="quiz-next-btn" className="btn-glow rounded-full px-6 py-3 font-semibold inline-flex items-center gap-2 disabled:opacity-40 disabled:pointer-events-none">
                {idx === QUIZ.length - 1 ? "See results" : "Next"} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
