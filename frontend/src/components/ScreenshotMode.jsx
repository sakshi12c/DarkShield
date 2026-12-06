import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UploadCloud, ImageIcon, Trash2, ScanSearch } from "lucide-react";
import { toast } from "sonner";
import { warmOcr } from "@/lib/ocr";

const OK = ["image/png", "image/jpeg", "image/webp"];

export const ScreenshotMode = ({ onScan, busy }) => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [drag, setDrag] = useState(false);
  const input = useRef(null);
  useEffect(() => { warmOcr(); }, []);
  const pick = (f) => {
    if (!f) return;
    if (!OK.includes(f.type)) return toast.error("Please upload a PNG, JPG or WEBP image");
    if (f.size > 10 * 1024 * 1024) return toast.error("Image must be under 10 MB");
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };
  const clear = () => { setFile(null); setPreview(""); if (input.current) input.current.value = ""; };

  return (
    <div className="space-y-6" data-testid="screenshot-mode-panel">
      <input ref={input} type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={(e) => pick(e.target.files[0])} data-testid="screenshot-file-input" />
      <AnimatePresence mode="wait">
        {!preview ? (
          <motion.div key="drop" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
            onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)}
            onDrop={(e) => { e.preventDefault(); setDrag(false); pick(e.dataTransfer.files[0]); }}
            onClick={() => input.current?.click()} data-testid="screenshot-dropzone"
            className={`cursor-pointer rounded-3xl border-2 border-dashed border-slate-600/70 neu-inset py-16 sm:py-20 px-6 text-center transition-colors duration-200 hover:border-cyan-500/60 ${drag ? "dropzone-active" : ""}`}>
            <div className="relative mx-auto w-20 h-20">
              <span className="absolute inset-0 rounded-full bg-cyan-500/20 pulse-ring" />
              <span className="relative grid place-items-center w-20 h-20 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#06B6D4] shadow-[0_0_30px_rgba(6,182,212,0.5)]"><UploadCloud className="w-9 h-9" /></span>
            </div>
            <p className="font-display text-xl font-semibold mt-6">Drag & drop your screenshot here</p>
            <p className="text-sm text-slate-400 mt-1">Text is read automatically — no typing needed</p>
            <button type="button" onClick={(e) => { e.stopPropagation(); input.current?.click(); }} data-testid="upload-screenshot-btn" className="mt-6 neu rounded-full px-5 py-2.5 text-sm font-semibold inline-flex items-center gap-2 hover:text-cyan-300 transition-colors">
              <ImageIcon className="w-4 h-4" /> Upload Screenshot
            </button>
            <p className="mt-4 text-[11px] font-mono text-slate-500">PNG · JPG · WEBP · max 10 MB</p>
          </motion.div>
        ) : (
          <motion.div key="preview" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl glass p-4" data-testid="screenshot-preview">
            <div className="relative rounded-2xl overflow-hidden bg-black/30 max-h-[420px] grid place-items-center">
              <img src={preview} alt="Screenshot preview" className="max-h-[420px] w-auto object-contain" data-testid="screenshot-preview-image" />
              {busy && <div className="scan-beam" />}
            </div>
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm text-slate-300 truncate" data-testid="screenshot-file-name">{file?.name}</p>
              <div className="flex gap-2">
                <button onClick={clear} disabled={busy} data-testid="screenshot-remove-btn" className="neu rounded-xl px-4 py-3 text-sm inline-flex items-center gap-2 hover:text-red-400 transition-colors"><Trash2 className="w-4 h-4" /> Remove</button>
                <button onClick={() => onScan(file)} disabled={busy} data-testid="analyse-screenshot-btn" className="btn-glow rounded-xl px-6 py-3 font-semibold inline-flex items-center gap-2 disabled:opacity-50"><ScanSearch className="w-5 h-5" /> Analyse Screenshot</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
