import { Link } from "react-router-dom";
import { Logo } from "./Navbar";

export const Footer = () => (
  <footer className="relative z-10 border-t border-slate-800/80 mt-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 flex flex-col md:flex-row gap-6 md:items-center justify-between">
      <div className="space-y-2">
        <Logo />
        <p className="text-sm text-slate-400">Shop Smarter. Detect Deception.</p>
      </div>
      <div className="flex flex-wrap gap-5 text-sm text-slate-400">
        <Link to="/scanner" className="hover:text-white transition-colors" data-testid="footer-scanner-link">Scanner</Link>
        <Link to="/history" className="hover:text-white transition-colors" data-testid="footer-history-link">History</Link>
        <Link to="/quiz" className="hover:text-white transition-colors" data-testid="footer-quiz-link">Awareness Quiz</Link>
        <Link to="/checklist" className="hover:text-white transition-colors" data-testid="footer-checklist-link">Buyer Checklist</Link>
        <Link to="/about" className="hover:text-white transition-colors" data-testid="footer-about-link">About</Link>
      </div>
      <p className="text-xs font-mono text-slate-500">© {new Date().getFullYear()} DarkShield · Ethical shopping initiative</p>
    </div>
  </footer>
);
