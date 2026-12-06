import { useState } from "react";
import { Globe, ScanLine, X } from "lucide-react";
import { PRESETS } from "@/data/patterns";

export const UrlMode = ({ onScan, busy }) => {
  const [url, setUrl] = useState("");
  const submit = (e) => {
    e.preventDefault();
    if (url.trim()) onScan(url.trim());
  };
  return (
    <div className="space-y-7" data-testid="url-mode-panel">
      <form onSubmit={submit} className="neu-inset rounded-2xl p-2 flex flex-col sm:flex-row gap-2">
        <div className="flex items-center flex-1 gap-3 px-4">
          <Globe className="w-5 h-5 text-cyan-400 shrink-0" />
          <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://www.shopping-site.com/product..." data-testid="url-scan-input"
            className="w-full bg-transparent py-4 text-base sm:text-lg outline-none placeholder:text-slate-500" />
          {url && <button type="button" onClick={() => setUrl("")} data-testid="url-clear-btn" className="p-1 text-slate-500 hover:text-white transition-colors"><X className="w-4 h-4" /></button>}
        </div>
        <button type="submit" disabled={busy || !url.trim()} data-testid="scan-submit-button" className="btn-glow rounded-xl px-7 py-4 font-semibold inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:pointer-events-none">
          <ScanLine className="w-5 h-5" /> Scan Website
        </button>
      </form>
      <div>
        <p className="overline-label mb-3">One-click presets</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {PRESETS.map((p) => (
            <button key={p.key} disabled={busy} onClick={() => onScan(p.url)} data-testid={`preset-${p.key}-btn`}
              className="group neu lift rounded-2xl px-4 py-4 text-left disabled:opacity-50">
              <span className="flex items-center gap-2.5">
                <span className="grid place-items-center w-8 h-8 rounded-lg font-display font-bold text-sm" style={{ background: `${p.color}22`, color: p.color }}>{p.name[0]}</span>
                <span className="font-semibold">{p.name}</span>
              </span>
              <span className="block mt-2 text-[11px] font-mono text-slate-500 group-hover:text-cyan-400 transition-colors truncate">{p.url.replace("https://", "")}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
