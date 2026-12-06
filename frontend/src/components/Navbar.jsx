import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ShieldCheck, Menu, X, ScanLine } from "lucide-react";

const LINKS = [
  { to: "/", label: "Home", id: "home" },
  { to: "/scanner", label: "Scanner", id: "scanner" },
  { to: "/results", label: "Results", id: "results" },
  { to: "/history", label: "History", id: "history" },
  { to: "/quiz", label: "Quiz", id: "quiz" },
  { to: "/checklist", label: "Checklist", id: "checklist" },
  { to: "/about", label: "About", id: "about" },
];

const linkCls = ({ isActive }) =>
  `px-3.5 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${isActive ? "bg-white/10 text-white" : "text-slate-400 hover:text-white hover:bg-white/5"}`;

export const Logo = () => (
  <Link to="/" data-testid="nav-logo" className="flex items-center gap-2.5 group">
    <span className="relative grid place-items-center w-9 h-9 rounded-xl bg-gradient-to-br from-[#3B82F6] to-[#06B6D4] shadow-[0_0_24px_rgba(6,182,212,0.45)] transition-transform duration-300 group-hover:rotate-6">
      <ShieldCheck className="w-5 h-5 text-white" strokeWidth={2.4} />
    </span>
    <span className="font-display text-lg font-bold tracking-tight">Dark<span className="text-cyan-400">Shield</span></span>
  </Link>
);

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#0F172A]/85 border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
        <Logo />
        <nav className="hidden lg:flex items-center gap-1" data-testid="desktop-nav">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"} className={linkCls} data-testid={`nav-${l.id}-link`}>{l.label}</NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <span className="hidden md:flex items-center gap-2 text-xs font-mono text-emerald-400/90">
            <span className="relative flex w-2 h-2"><span className="absolute inset-0 rounded-full bg-emerald-400 pulse-ring" /><span className="relative w-2 h-2 rounded-full bg-emerald-400" /></span>
            LIVE
          </span>
          <Link to="/scanner" data-testid="nav-quick-scan-btn" className="hidden sm:inline-flex btn-glow items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold">
            <ScanLine className="w-4 h-4" /> Quick Scan
          </Link>
          <button data-testid="mobile-menu-toggle" onClick={() => setOpen(!open)} className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition-colors" aria-label="Menu">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="lg:hidden border-t border-slate-800 bg-[#0F172A]/95 px-4 py-3 grid gap-1" data-testid="mobile-nav">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"} onClick={() => setOpen(false)} className={linkCls} data-testid={`mobile-nav-${l.id}-link`}>{l.label}</NavLink>
          ))}
        </nav>
      )}
    </header>
  );
};
