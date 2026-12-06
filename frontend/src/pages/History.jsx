import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Eye, Globe, ImageIcon, History as HistoryIcon, ScanLine } from "lucide-react";
import { toast } from "sonner";
import { listScans, deleteScan, clearScans, errMsg } from "@/lib/api";
import { levelColor } from "@/data/patterns";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const Row = ({ s, onDelete }) => {
  const c = levelColor(s.risk_level);
  return (
    <motion.div layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -30 }}
      className="glass lift rounded-2xl p-4 sm:p-5 grid grid-cols-[auto_1fr] sm:grid-cols-[auto_1fr_auto_auto] gap-4 items-center" data-testid={`history-row-${s.id}`}>
      <div className="grid place-items-center w-14 h-14 rounded-2xl neu font-display text-xl font-bold" style={{ color: c }}>{s.risk_score}</div>
      <div className="min-w-0">
        <p className="font-semibold truncate">{s.website_name}</p>
        <p className="text-xs text-slate-400 truncate">{s.url}</p>
        <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono text-slate-500">
          <span className="inline-flex items-center gap-1">{s.scan_type === "URL Scan" ? <Globe className="w-3 h-3" /> : <ImageIcon className="w-3 h-3" />}{s.scan_type}</span>
          <span>{new Date(s.created_at).toLocaleString()}</span>
          <span>{s.pattern_count} patterns</span>
        </p>
      </div>
      <span className="hidden sm:inline px-3 py-1 rounded-full text-xs font-semibold" style={{ color: c, background: `${c}1A`, border: `1px solid ${c}55` }}>{s.risk_level}</span>
      <div className="col-span-2 sm:col-span-1 flex gap-2 justify-end">
        <Link to={`/results/${s.id}`} data-testid={`history-view-${s.id}`} className="neu rounded-xl px-3 py-2 text-sm inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors"><Eye className="w-4 h-4" /> View</Link>
        <button onClick={() => onDelete(s.id)} data-testid={`history-delete-${s.id}`} className="neu rounded-xl px-3 py-2 text-sm inline-flex items-center gap-1.5 hover:text-red-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
      </div>
    </motion.div>
  );
};

export default function History() {
  const [items, setItems] = useState(null);
  useEffect(() => { listScans().then(setItems).catch((e) => { toast.error(errMsg(e)); setItems([]); }); }, []);

  const remove = async (id) => {
    try { await deleteScan(id); setItems((l) => l.filter((x) => x.id !== id)); toast.success("Scan deleted"); } catch (e) { toast.error(errMsg(e)); }
  };
  const clearAll = async () => {
    try { await clearScans(); setItems([]); toast.success("History cleared"); } catch (e) { toast.error(errMsg(e)); }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 pt-12 sm:pt-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="overline-label">Scan archive</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mt-2">History</h1>
          <p className="text-slate-400 mt-2 text-sm">Scans saved on this device.</p>
        </div>
        {items?.length > 0 && (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <button data-testid="history-clear-all-btn" className="neu rounded-full px-5 py-2.5 text-sm font-semibold inline-flex items-center gap-2 hover:text-red-400 transition-colors"><Trash2 className="w-4 h-4" /> Clear all</button>
            </AlertDialogTrigger>
            <AlertDialogContent className="bg-[#0F172A] border-slate-700 text-white">
              <AlertDialogHeader>
                <AlertDialogTitle>Clear all scan history?</AlertDialogTitle>
                <AlertDialogDescription className="text-slate-400">This permanently deletes {items.length} saved scans.</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel data-testid="history-clear-cancel" className="bg-transparent border-slate-700 hover:bg-white/10 hover:text-white">Cancel</AlertDialogCancel>
                <AlertDialogAction data-testid="history-clear-confirm" onClick={clearAll} className="bg-red-600 hover:bg-red-500">Delete all</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
      </div>
      <div className="mt-8 space-y-3" data-testid="history-list">
        {items === null && <p className="text-slate-400" data-testid="history-loading">Loading…</p>}
        {items?.length === 0 && (
          <div className="glass rounded-3xl p-10 text-center" data-testid="history-empty">
            <HistoryIcon className="w-10 h-10 mx-auto text-cyan-400" />
            <p className="font-display text-xl font-semibold mt-3">No scans yet</p>
            <Link to="/scanner" data-testid="history-start-scan-btn" className="btn-glow inline-flex items-center gap-2 mt-5 rounded-full px-5 py-2.5 font-semibold"><ScanLine className="w-4 h-4" /> Start scanning</Link>
          </div>
        )}
        <AnimatePresence>{items?.map((s) => <Row key={s.id} s={s} onDelete={remove} />)}</AnimatePresence>
      </div>
    </div>
  );
}
