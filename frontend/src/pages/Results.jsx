import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Download, RotateCcw, Lightbulb, Globe, ImageIcon, Clock, ShieldCheck, Info, ScanLine, ListChecks } from "lucide-react";
import { toast } from "sonner";
import { RiskGauge } from "@/components/RiskGauge";
import { PatternCard } from "@/components/PatternCard";
import { PatternRadar, PatternBars } from "@/components/Charts";
import { getScan, listScans, pdfUrl, errMsg } from "@/lib/api";
import { levelColor, MODE_LABEL } from "@/data/patterns";

const Meta = ({ icon: Icon, label, value, testId }) => (
  <div className="neu rounded-2xl px-4 py-3 min-w-0">
    <p className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-slate-500"><Icon className="w-3.5 h-3.5" />{label}</p>
    <p className="mt-1 font-semibold truncate" data-testid={testId}>{value}</p>
  </div>
);

const Empty = () => (
  <div className="max-w-xl mx-auto px-4 pt-24 text-center" data-testid="results-empty">
    <ScanLine className="w-12 h-12 mx-auto text-cyan-400" />
    <h1 className="font-display text-3xl font-bold mt-4">No results yet</h1>
    <p className="text-slate-400 mt-2">Run your first scan to see the risk dashboard.</p>
    <Link to="/scanner" data-testid="results-go-scan-btn" className="btn-glow inline-flex mt-6 rounded-full px-6 py-3 font-semibold">Open scanner</Link>
  </div>
);

export default function Results() {
  const { id } = useParams();
  const nav = useNavigate();
  const [scan, setScan] = useState(null);
  const [state, setState] = useState("loading");

  useEffect(() => {
    setState("loading");
    const load = id ? getScan(id) : listScans().then((l) => l[0] || null);
    load.then((s) => { setScan(s); setState(s ? "ok" : "empty"); })
      .catch((e) => { toast.error(errMsg(e)); setState("empty"); });
  }, [id]);

  if (state === "loading") return <div className="grid place-items-center pt-40" data-testid="results-loading"><div className="w-12 h-12 rounded-full border-2 border-cyan-500 border-t-transparent animate-spin" /></div>;
  if (state === "empty") return <Empty />;

  const color = levelColor(scan.risk_level);
  const total = scan.patterns.reduce((a, p) => a + p.points, 0);
  const date = new Date(scan.created_at).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-10 sm:pt-14" data-testid="results-dashboard">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
        <div className="min-w-0">
          <p className="overline-label">Audit report · {scan.id.slice(0, 8)}</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mt-2 truncate" data-testid="result-website-name">{scan.website_name}</h1>
          <p className="text-slate-400 mt-2 text-sm truncate" data-testid="result-url">{scan.url}</p>
        </div>
        <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-3">
          <button onClick={() => nav("/scanner")} data-testid="scan-again-btn" className="neu rounded-full px-5 py-3 text-sm font-semibold inline-flex items-center justify-center gap-2 hover:text-cyan-300 transition-colors"><RotateCcw className="w-4 h-4" /> Scan again</button>
          <Link to={`/checklist?scan=${scan.id}`} data-testid="open-checklist-btn" className="neu rounded-full px-5 py-3 text-sm font-semibold inline-flex items-center justify-center gap-2 hover:text-emerald-300 transition-colors"><ListChecks className="w-4 h-4" /> Smart Buyer Checklist</Link>
          <a href={pdfUrl(scan.id)} data-testid="download-pdf-btn" className="btn-glow rounded-full px-5 py-3 text-sm font-semibold inline-flex items-center justify-center gap-2"><Download className="w-4 h-4" /> Download PDF</a>
        </div>
      </div>

      <div className="mt-8 grid lg:grid-cols-[360px_1fr] gap-6">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass rounded-3xl p-6 flex flex-col items-center relative overflow-hidden lg:self-start">
          <div className="ds-orb w-56 h-56 top-0" style={{ background: `${color}33` }} />
          <p className="relative overline-label self-start">Risk meter</p>
          <div className="relative mt-2"><RiskGauge score={scan.risk_score} level={scan.risk_level} /></div>
          <p className="relative text-sm text-slate-400 text-center mt-2" data-testid="result-pattern-count">{scan.pattern_count} dark pattern {scan.pattern_count === 1 ? "category" : "categories"} detected</p>
        </motion.div>
        <div className="space-y-6">
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
            <Meta icon={scan.scan_type === "URL Scan" ? Globe : ImageIcon} label="Scan type" value={scan.scan_type} testId="result-scan-type" />
            <Meta icon={ShieldCheck} label="Risk level" value={`${scan.risk_level} Risk`} testId="result-risk-level" />
            <Meta icon={Clock} label="Scanned" value={date} testId="result-scan-date" />
            <Meta icon={Info} label="Analysis" value={scan.scan_type === "Screenshot Scan" && scan.analysis_mode === "live" ? "OCR text analysis" : MODE_LABEL[scan.analysis_mode]} testId="result-analysis-mode" />
          </div>
          {scan.summary && <div className="glass rounded-2xl p-5 text-slate-200 leading-relaxed border-l-4" style={{ borderLeftColor: color }} data-testid="result-summary">{scan.summary}</div>}
          {scan.analysis_mode === "estimated" && <p className="text-xs text-amber-300/90 font-mono" data-testid="result-estimated-note">Live page content was blocked or incomplete for this site, so findings are based on phrases commonly reported on its pages. For exact evidence, upload a screenshot.</p>}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass rounded-2xl p-5"><p className="overline-label mb-2">Deception radar</p><PatternRadar patterns={scan.patterns} /></div>
            <div className="glass rounded-2xl p-5"><p className="overline-label mb-4">Risk contribution</p><PatternBars patterns={scan.patterns} total={total} /></div>
          </div>
        </div>
      </div>

      <section className="mt-10 grid lg:grid-cols-[1fr_380px] gap-6 items-start">
        <div>
          <h2 className="font-display text-2xl font-bold">Detected dark patterns</h2>
          {scan.patterns.length === 0 ? (
            <div className="mt-4 glass rounded-2xl p-6 text-slate-300" data-testid="no-patterns-msg">No dark patterns were detected in this scan. Still, stay alert at checkout.</div>
          ) : (
            <div className="mt-4 grid md:grid-cols-2 gap-5">{scan.patterns.map((p, i) => <PatternCard key={p.key} p={p} i={i} />)}</div>
          )}
        </div>
        <aside className="neu rounded-3xl p-6 lg:sticky lg:top-24" data-testid="recommendations-panel">
          <p className="flex items-center gap-2 font-display text-lg font-semibold"><Lightbulb className="w-5 h-5 text-amber-400" /> Recommendations</p>
          <ol className="mt-4 space-y-3">
            {scan.recommendations.map((r, i) => (
              <li key={i} className="flex gap-3 text-sm text-slate-300 leading-relaxed" data-testid={`recommendation-${i}`}>
                <span className="grid place-items-center w-6 h-6 rounded-full bg-cyan-500/15 text-cyan-300 font-mono text-xs shrink-0">{i + 1}</span>{r}
              </li>
            ))}
          </ol>
        </aside>
      </section>

      {scan.extracted_text && (
        <details className="mt-8 glass rounded-2xl p-5" data-testid="extracted-text-panel">
          <summary className="cursor-pointer font-semibold text-sm">Text extracted from screenshot (OCR)</summary>
          <p className="mt-3 text-sm text-slate-400 whitespace-pre-wrap font-mono">{scan.extracted_text}</p>
        </details>
      )}
    </div>
  );
}
