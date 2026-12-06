import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Globe, ImageIcon } from "lucide-react";
import { toast } from "sonner";
import { UrlMode } from "@/components/UrlMode";
import { ScreenshotMode } from "@/components/ScreenshotMode";
import { ScanningOverlay } from "@/components/ScanningOverlay";
import { scanUrl, scanScreenshot, errMsg } from "@/lib/api";
import { extractText } from "@/lib/ocr";

const MODES = [
  { id: "url", label: "URL Scanner", short: "URL", icon: Globe },
  { id: "screenshot", label: "Screenshot Analyser", short: "Screenshot", icon: ImageIcon },
];

export default function Scanner() {
  const [mode, setMode] = useState("url");
  const [busy, setBusy] = useState(false);
  const [target, setTarget] = useState("");
  const nav = useNavigate();

  const run = async (label, fn) => {
    setBusy(true);
    setTarget(label);
    const minDelay = new Promise((r) => setTimeout(r, 2600));
    try {
      const [res] = await Promise.all([fn(), minDelay]);
      nav(`/results/${res.id}`);
    } catch (e) {
      toast.error(errMsg(e));
      setBusy(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 pt-12 sm:pt-16">
      {busy && <ScanningOverlay target={target} />}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <p className="overline-label">Scanner console</p>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mt-2">Scan for <span className="text-gradient">deception.</span></h1>
        <p className="text-slate-400 mt-3 max-w-xl">Analyse a live shopping page or upload a screenshot of a product page, cart or checkout.</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-10 glass rounded-[28px] p-5 sm:p-8 relative overflow-hidden">
        <div className="ds-orb w-64 h-64 -top-24 -right-16 bg-[#06B6D4]/20" />
        <div className="relative inline-flex neu-inset rounded-full p-1.5 mb-8 w-full sm:w-auto" role="tablist">
          {MODES.map((m) => (
            <button key={m.id} role="tab" aria-selected={mode === m.id} onClick={() => !busy && setMode(m.id)} data-testid={`mode-${m.id}-tab`}
              className={`relative flex-1 sm:flex-none rounded-full px-4 sm:px-6 py-2.5 text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors ${mode === m.id ? "text-white" : "text-slate-400 hover:text-white"}`}>
              {mode === m.id && <motion.span layoutId="modePill" className="absolute inset-0 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#06B6D4]" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
              <m.icon className="relative w-4 h-4" /><span className="relative hidden sm:inline">{m.label}</span><span className="relative sm:hidden">{m.short}</span>
            </button>
          ))}
        </div>
        <div className="relative">
          {mode === "url"
            ? <UrlMode busy={busy} onScan={(u) => run(u, () => scanUrl(u))} />
            : <ScreenshotMode busy={busy} onScan={(f) => run(f.name, async () => scanScreenshot(await extractText(f), f.name))} />}
        </div>
      </motion.div>
    </div>
  );
}
