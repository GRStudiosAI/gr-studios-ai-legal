import { Link } from 'react-router-dom';
import { useBranding } from '../contexts/BrandingContext';
import Logo from './Logo';
import { FileText, ExternalLink } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { branding } = useBranding();

  return (
    <footer className="relative bg-slate-950 border-t border-white/5 py-6 md:py-8 w-full overflow-hidden shrink-0">
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--primary-color)]/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center gap-5 mb-6">
          
          <div className="flex flex-col items-center shrink-0">
            <Link to="/" className="scale-90 md:scale-100 origin-center transition-transform">
              <Logo size="sm" />
            </Link>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 max-w-4xl px-2">
             <Link to="/privacy" className="text-slate-400 hover:text-[var(--accent-color)] text-[10px] sm:text-xs uppercase tracking-wider transition-colors">Privacy</Link>
             <Link to="/privacy/discord" className="text-slate-400 hover:text-[var(--accent-color)] text-[10px] sm:text-xs uppercase tracking-wider transition-colors">Discord Privacy</Link>
             <Link to="/terms/discord" className="text-slate-400 hover:text-[var(--accent-color)] text-[10px] sm:text-xs uppercase tracking-wider transition-colors">Discord Terms</Link>
             <Link to="/terms" className="text-slate-400 hover:text-[var(--accent-color)] text-[10px] sm:text-xs uppercase tracking-wider transition-colors">Terms</Link>
             <Link to="/dmca" className="text-slate-400 hover:text-[var(--accent-color)] text-[10px] sm:text-xs uppercase tracking-wider transition-colors">DMCA</Link>
             <Link to="/refund" className="text-slate-400 hover:text-[var(--accent-color)] text-[10px] sm:text-xs uppercase tracking-wider transition-colors">Refund</Link>
             <Link to="/aup" className="text-slate-400 hover:text-[var(--accent-color)] text-[10px] sm:text-xs uppercase tracking-wider transition-colors">AUP</Link>
             <Link to="/support" className="text-slate-400 hover:text-[var(--accent-color)] text-[10px] sm:text-xs uppercase tracking-wider transition-colors">Support</Link>
             <Link to="/aidocs" className="text-slate-400 hover:text-[var(--accent-color)] text-[10px] sm:text-xs uppercase tracking-wider transition-colors">AI Docs</Link>
             <Link to="/music/data-deletion" className="text-slate-400 hover:text-cyan-300 text-xs">GR Music data deletion</Link>
          </div>
          
        </div>

        <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-3 text-[9px] sm:text-[10px] text-slate-600 uppercase tracking-widest">
          <div className="text-center sm:text-left">
            &copy; {currentYear} {branding.siteName}. Primary Legal Website (<code className="font-mono text-slate-500">legal.grstudios.shop</code>).
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-[var(--accent-color)] rounded-full"></span> SYSTEM NOMINAL</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
